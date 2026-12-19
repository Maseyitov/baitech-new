import CatalogPage from '@/components/catalog/CatalogPage'
import CategorySeoText from '@/components/catalog/CategorySeoText'
import { getServerJSON } from '@/lib/api/server'
import { pageMeta, SITE_URL } from '@/lib/seo/meta'
import { Suspense } from 'react'

// Категория в адресе: /catalog/?category=<название или id>.
// Возвращает путь от корня до категории (для крошек) или null.
async function getCategoryTrail(searchParams) {
  const params = await searchParams
  const raw = Array.isArray(params?.category) ? params.category[0] : params?.category
  const key = String(raw || '').trim().toLowerCase()
  if (!key) return null

  const data = await getServerJSON('/products/categories/')
  const list = Array.isArray(data) ? data : data?.results || []
  const find = (items, trail) => {
    for (const c of items || []) {
      const next = [...trail, c]
      if (String(c.id) === key || String(c.name || '').trim().toLowerCase() === key) return next
      const found = find(c.subcategories || c.children, next)
      if (found) return found
    }
    return null
  }
  return find(list, [])
}

const hasSearch = async (searchParams) => {
  const params = await searchParams
  return Boolean(String(params?.query || '').trim())
}

// 1 товар, 2 товара, 5 товаров
const productsWord = (n) => {
  const mod10 = n % 10
  const mod100 = n % 100
  if (mod10 === 1 && mod100 !== 11) return 'товар'
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'товара'
  return 'товаров'
}

const categoryUrl = (c) => `${SITE_URL}/catalog/?category=${encodeURIComponent(c.name)}`

// SEO категории: meta_title, meta_description, seo_text с бэкенда, а если они
// не заполнены — заголовок и описание из названия категории. Рендерится на сервере.
export async function generateMetadata({ searchParams }) {
  // Результаты поиска не индексируем: это тонкие дубли каталога
  if (await hasSearch(searchParams)) {
    return {
      title: 'Поиск по каталогу',
      robots: { index: false, follow: true },
      alternates: { canonical: `${SITE_URL}/catalog/` },
    }
  }
  const trail = await getCategoryTrail(searchParams)
  const category = trail?.[trail.length - 1]
  if (!category) {
    return pageMeta({
      path: '/catalog',
      title: 'Каталог товаров — камеры, видеонаблюдение, СКУД и сети',
      description:
        'Каталог Байтех в Бишкеке: камеры видеонаблюдения, IP-камеры, регистраторы, СКУД, сигнализация, сетевое оборудование и комплектующие. Цены, наличие, доставка по Кыргызстану.',
    })
  }

  const count = Number(category.available_count ?? category.product_count) || 0
  // «| Baitech.kg» добавляет шаблон layout — если бэк тоже его допишет, убираем
  const ownTitle = String(category.meta_title || '')
    .replace(/\s*[|—–-]\s*(baitech(\.kg)?|байтех)\s*$/i, '')
    .trim()
  const title = ownTitle || `${category.name} — купить в Бишкеке`
  const description =
    category.meta_description ||
    `${category.name} в Бишкеке${count ? `: ${count} ${productsWord(count)}` : ''} в каталоге Байтех. Цены, наличие и доставка по Кыргызстану.`
  const meta = pageMeta({ path: '/catalog', title, description })
  const url = categoryUrl(category)
  return {
    ...meta,
    alternates: { canonical: url },
    openGraph: { ...meta.openGraph, url },
  }
}

export default async function Page({ searchParams }) {
  const trail = await getCategoryTrail(searchParams)
  const category = trail?.[trail.length - 1]
  const search = await hasSearch(searchParams)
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
      {/* Каталог грузит товары в браузере; пока он грузится, в HTML для
          поисковиков есть H1 категории (визуально скрыт) */}
      <Suspense fallback={null}>
        <CatalogPage seoH1={search ? '' : category?.name || 'Каталог товаров'} />
      </Suspense>
      <CategorySeoText text={category?.seo_text} />
    </>
  )
}
