// SEO страницы товара: title, description, canonical, Open Graph и Schema.org
// приходят с бэкенда (GET /products/products/<id>/seo/) и рендерятся на сервере.
import { getServerJSON, getServerJSONOrMissing } from "@/lib/api/server";
import { productHref } from "@/lib/catalog/links";
import { getCategoryTree, getDistinctProductNames } from "@/lib/seo/serverData";
import { productJsonLd } from "@/lib/seo/productLd";
import { productDescription, productTitle } from "@/lib/seo/productMeta";
import { pageUrl } from "@/lib/seo/meta";

export const dynamicParams = true;
export const revalidate = 3600;

const FALLBACK_IDS = ["1", "2", "3"];

export async function generateStaticParams() {
  const data = await getServerJSON("/products/products/");
  const products = Array.isArray(data) ? data : data?.results || [];
  const params = products
    .filter((p) => p?.id !== undefined && p?.id !== null)
    .map((p) => ({ id: String(p.slug || p.id) }));
  return params.length > 0 ? params : FALLBACK_IDS.map((id) => ({ id }));
}

const productPath = (id) => `/products/products/${encodeURIComponent(id)}/`;

export async function generateMetadata({ params }) {
  const { id } = await params;
  const [{ data: seo, missing }, product, distinctNames] = await Promise.all([
    getServerJSONOrMissing(`${productPath(id)}seo/`),
    getServerJSON(productPath(id)),
    getDistinctProductNames(),
  ]);
  if (!seo) {
    // noindex — только если товара нет. Бэкенд просто не ответил — не просим
    // Google выкинуть рабочую страницу из поиска.
    return {
      title: "Товар",
      ...(missing
        ? { robots: { index: false, follow: true } }
        : { alternates: { canonical: pageUrl(`/productdetail/${id}`) } }),
    };
  }

  const title = productTitle(seo, distinctNames?.[product?.id]);
  const description = productDescription(seo);
  const canonical = product ? pageUrl(productHref(product)) : seo.canonical;
  const images = seo.image
    ? [{ url: seo.image, alt: seo.h1 }]
    : [{ url: "/og-image.jpg", width: 1200, height: 630 }];

  return {
    title,
    description,
    alternates: { canonical },
    robots: seo.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      url: canonical,
      title,
      description,
      siteName: "Baitech",
      locale: "ru_KG",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}

export default async function ProductDetailLayout({ children, params }) {
  const { id } = await params;
  const [seo, product, categories] = await Promise.all([
    getServerJSON(`${productPath(id)}seo/`),
    getServerJSON(productPath(id)),
    getCategoryTree(),
  ]);
  return (
    <>
      {seo?.json_ld ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: productJsonLd(seo.json_ld, product, categories),
          }}
        />
      ) : null}
      {children}
    </>
  );
}
