import CatalogPage from '@/components/catalog/CatalogPage'
import CategorySeoText from '@/components/catalog/CategorySeoText'
import { getServerJSON } from '@/lib/api/server'
import { pageMeta, SITE_URL } from '@/lib/seo/meta'
import { getCatalogPage, getCategoryTree } from '@/lib/seo/serverData'
import { catalogUrl, categoryHref } from '@/lib/catalog/links'
import { CATEGORY_TEXTS } from '@/lib/seo/categoryTexts'
import { CATEGORY_TEXTS_EN } from '@/lib/seo/categoryTexts.en'
import { CATEGORY_TEXTS_KY } from '@/lib/seo/categoryTexts.ky'
import { tx } from '@/lib/tx'
import { resolveOldLink } from '@/lib/seo/oldLinks'
import { notFound, permanentRedirect } from 'next/navigation'

const one = (value) => (Array.isArray(value) ? value[0] : value)

async function getCategories() {
  const data = await getServerJSON('/products/categories/')
  return Array.isArray(data) ? data : data?.results || []
}

// Категория в адресе: /catalog/<slug>/, в старых ссылках — ?category=<название или id>
// (в разметке товаров с бэкенда был ещё ?category_id=).
// Возвращает путь от корня до категории (для крошек) или null.
async function getCategoryTrail({ params, searchParams }) {
  const [{ slug }, query] = await Promise.all([params, searchParams])
  const key = String(one(query?.category) || one(query?.category_id) || '')
    .trim()
    .toLowerCase()
  if (!slug && !key) return null

  const matches = slug
    ? (c) => slug.length === 1 && c.slug === slug[0]
    : (c) => String(c.id) === key || String(c.name || '').trim().toLowerCase() === key
  const find = (items, trail) => {
    for (const c of items || []) {
      const next = [...trail, c]
      if (matches(c)) return next
      const found = find(c.subcategories || c.children, next)
      if (found) return found
    }
    return null
  }
  return find(await getCategories(), [])
}

const hasSearch = async (searchParams) => {
  const params = await searchParams
  return Boolean(String(params?.query || '').trim())
}

// Сколько товаров на первой странице каталога (как DEFAULT_PAGE_SIZE в браузере)
const PREVIEW_SIZE = 12

// Фото плитки — у первого товара из неё или её подкатегорий, как в каталоге
function coverFrom(category, products) {
  const ids = new Set()
  const walk = (c) => {
    ids.add(c.id)
    ;(c.subcategories || []).forEach(walk)
  }
  walk(category)
  return (
    products.find((p) => ids.has(p.category) && p.existing_images.length > 0)
      ?.existing_images[0].image || null
  )
}

// ?page=3 → 3; всё остальное — первая страница
const getPageNumber = async (searchParams) => {
  const { page } = (await searchParams) || {}
  return /^[1-9]\d{0,3}$/.test(String(page)) ? Number(page) : 1
}

// Страница категории для HTML с сервера. Только для чистого адреса
// (без поиска, фильтров и сортировки) — иначе null.
async function getPreview(searchParams, trail) {
  const params = await searchParams
  const isPlain = (key) => key === 'category' || key === 'page' || key.startsWith('utm_')
  if (!Object.keys(params || {}).every(isPlain)) return null
  if (params?.category && !trail) return null

  const category = trail?.[trail.length - 1]
  const page = await getPageNumber(searchParams)
  const [listing, tree] = await Promise.all([
    getCatalogPage(category?.name || '', page, PREVIEW_SIZE),
    getCategoryTree(),
  ])
  if (!listing?.products.length) return null
  // Пустые разделы не показываем — как и сам каталог
  const tiles = (category ? category.subcategories || [] : tree || [])
    .filter((c) => c.product_count !== 0)
    .map((c) => ({
      id: c.id,
      name: c.name,
      slug: c.slug,
      parent: c.parent ?? null,
      image: c.image || coverFrom(c, listing.firstProducts),
    }))
  return {
    category: category?.name ?? null,
    title: category?.name || '',
    crumbs: (trail || []).map(({ name, slug }) => ({ name, slug })),
    tiles,
    products: listing.products,
    page,
    totalPages: listing.totalPages,
  }
}

// 1 товар, 2 товара, 5 товаров
const productsWord = (n) => {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return 'товар'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'товара'
  return 'товаров'
}

// Русский текст из админки важнее нашего; переводы наши, пока их нет в админке
const categoryText = (category) =>
  tx(
    category?.seo_text || CATEGORY_TEXTS[category?.slug] || '',
    CATEGORY_TEXTS_EN[category?.slug],
    CATEGORY_TEXTS_KY[category?.slug],
  )

const categoryUrl = (c) => `${SITE_URL}${categoryHref(c)}`

// SEO категории: meta_title, meta_description, seo_text с бэкенда, а если они
// не заполнены — заголовок и описание из названия категории. Рендерится на сервере.
export async function generateMetadata({ params, searchParams }) {
  // Результаты поиска не индексируем: это тонкие дубли каталога
  if (await hasSearch(searchParams)) {
    return {
      title: 'Поиск по каталогу',
      robots: { index: false, follow: true },
      alternates: { canonical: `${SITE_URL}/catalog/` },
    }
  }
  const trail = await getCategoryTrail({ params, searchParams })
  const category = trail?.[trail.length - 1]
  // Вторая и следующие страницы — отдельные адреса: иначе Google считает их
  // копией первой и не доходит до остальных товаров
  const page = await getPageNumber(searchParams)
  const pageTitle = page > 1 ? ` — страница ${page}` : ''
  // Страницы с таким номером уже нет (товаров стало меньше) — не индексируем
  const listing =
    page > 1 ? await getCatalogPage(category?.name || '', page, PREVIEW_SIZE) : null
  const isEmptyPage = Boolean(listing) && listing.products.length === 0
  const noindex = { robots: { index: false, follow: true } }
  if (!category) {
    const url = page > 1 ? `${SITE_URL}/catalog/?page=${page}` : `${SITE_URL}/catalog/`
    const meta = pageMeta({
      path: '/catalog',
      title: `Каталог товаров — камеры, видеонаблюдение, СКУД и сети${pageTitle}`,
      description:
        'Каталог Байтех в Бишкеке: камеры видеонаблюдения, IP-камеры, регистраторы, СКУД, сигнализация, сетевое оборудование и комплектующие. Цены, наличие, доставка по Кыргызстану.',
    })
    return {
      ...meta,
      ...(isEmptyPage ? noindex : {}),
      alternates: { canonical: url },
      openGraph: { ...meta.openGraph, url },
    }
  }

  const count = Number(category.available_count ?? category.product_count) || 0
  // «| Baitech.kg» добавляет шаблон layout — если бэк тоже его допишет, убираем
  const ownTitle = String(category.meta_title || '')
    .replace(/\s*[|—–-]\s*(baitech(\.kg)?|байтех)\s*$/i, '')
    .trim()
  const title = `${ownTitle || `${category.name} — купить в Бишкеке`}${pageTitle}`
  const description =
    category.meta_description ||
    `${category.name} в Бишкеке${count ? `: ${count} ${productsWord(count)}` : ''} в каталоге Байтех. Цены, наличие и доставка по Кыргызстану.`
  const meta = pageMeta({ path: '/catalog', title, description })
  const url = `${categoryUrl(category)}${page > 1 ? `?page=${page}` : ''}`
  return {
    ...meta,
    // Пустая категория — «мягкая 404» для Google: не индексируем, пока нет товаров
    ...(category.product_count === 0 || isEmptyPage ? noindex : {}),
    alternates: { canonical: url },
    openGraph: { ...meta.openGraph, url },
  }
}

export default async function Page({ params, searchParams }) {
  const [{ slug }, query] = await Promise.all([params, searchParams])
  const trail = await getCategoryTrail({ params, searchParams })
  const category = trail?.[trail.length - 1]
  // Старые ссылки (?category=…) — на адрес категории; фильтры и страница остаются
  if (category?.slug && !slug) {
    const rest = new URLSearchParams()
    for (const [key, value] of Object.entries(query)) {
      if (key !== 'category_id') rest.set(key, one(value))
    }
    rest.set('category', category.name)
    permanentRedirect(catalogUrl(rest, trail))
  }
  // Такой категории нет. Если молчит бэкенд, 404 не отдаём: каталог откроется
  // и сам найдёт категорию в браузере.
  if (slug && !category && (await getCategories()).some((c) => c.slug)) {
    const target = await resolveOldLink(['catalog', ...slug], query)
    if (target) permanentRedirect(target)
    notFound()
  }
  const search = await hasSearch(searchParams)
  const preview = slug && !category ? null : await getPreview(searchParams, trail)
  const isFirstPage = (await getPageNumber(searchParams)) === 1
  const breadcrumbs = category
    ? {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Главная', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Каталог', item: `${SITE_URL}/catalog/` },
          ...trail.map((c, i) => ({
            '@type': 'ListItem',
            position: i + 3,
            name: c.name,
            item: categoryUrl(c),
          })),
        ],
      }
    : null
  return (
    <>
      {breadcrumbs ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(breadcrumbs).replace(/</g, '\\u003c'),
          }}
        />
      ) : null}
      {/* Полный список с фильтрами грузится в браузере; до этого показываем
          первую страницу категории с сервера (preview) */}
      <CatalogPage
        seoH1={search ? '' : category?.name || 'Каталог товаров'}
        preview={preview}
        category={category ? { name: category.name, slug: category.slug } : null}
      />
      {/* Текст — только на первой странице, чтобы не повторялся на остальных */}
      <CategorySeoText
        key={category?.slug}
        title={category?.name}
        text={isFirstPage ? categoryText(category) : ''}
      />
    </>
  )
}
