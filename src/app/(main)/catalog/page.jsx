import CatalogPage from '@/components/catalog/CatalogPage'
import CategorySeoText from '@/components/catalog/CategorySeoText'
import { getServerJSON } from '@/lib/api/server'
import { Suspense } from 'react'

// Категория в адресе: /catalog/?category=<название или id>
async function getCategory(searchParams) {
  const params = await searchParams
  const raw = Array.isArray(params?.category) ? params.category[0] : params?.category
  const key = String(raw || '').trim().toLowerCase()
  if (!key) return null

  const data = await getServerJSON('/products/categories/')
  const list = Array.isArray(data) ? data : data?.results || []
  const find = (items) => {
    for (const c of items || []) {
      if (String(c.id) === key || String(c.name || '').trim().toLowerCase() === key) return c
      const found = find(c.subcategories || c.children)
      if (found) return found
    }
    return null
  }
  return find(list)
}

// SEO категории приходит с бэкенда (meta_title, meta_description, seo_text) и рендерится на сервере
export async function generateMetadata({ searchParams }) {
  const category = await getCategory(searchParams)
  if (!category) {
    return { alternates: { canonical: 'https://baitech.kg/catalog/' } }
  }

  const url = `https://baitech.kg/catalog/?category=${encodeURIComponent(category.name)}`
  const title = category.meta_title || category.name
  const description = category.meta_description || undefined
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title, description, siteName: 'Baitech', locale: 'ru_KG' },
  }
}

export default async function Page({ searchParams }) {
  const category = await getCategory(searchParams)
  return (
    <>
      <Suspense fallback={null}>
        <CatalogPage />
      </Suspense>
      <CategorySeoText text={category?.seo_text} />
    </>
  )
}
