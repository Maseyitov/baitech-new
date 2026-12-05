// SEO страницы товара: title, description, canonical, Open Graph и Schema.org
// приходят с бэкенда (GET /products/products/<id>/seo/) и рендерятся на сервере.
import { getServerJSON } from "@/lib/api/server";

export const dynamicParams = true;
export const revalidate = 3600;

const FALLBACK_IDS = ["1", "2", "3"];

export async function generateStaticParams() {
  const data = await getServerJSON("/products/products/");
  const products = Array.isArray(data) ? data : data?.results || [];
  const params = products
    .filter((p) => p?.id !== undefined && p?.id !== null)
    .map((p) => ({ id: String(p.id) }));
  return params.length > 0 ? params : FALLBACK_IDS.map((id) => ({ id }));
}

function productSeo(id) {
  return getServerJSON(`/products/products/${encodeURIComponent(id)}/seo/`);
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const seo = await productSeo(id);
  if (!seo) return { title: "Товар", robots: { index: false, follow: true } };

  const images = seo.image
    ? [{ url: seo.image, alt: seo.h1 }]
    : [{ url: "/og-image.jpg", width: 1200, height: 630 }];

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: seo.canonical },
    robots: seo.noindex
      ? { index: false, follow: true }
      : { index: true, follow: true },
    openGraph: {
      type: "website",
      url: seo.canonical,
      title: seo.title,
      description: seo.description,
      siteName: "Baitech",
      locale: "ru_KG",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: images.map((i) => i.url),
    },
  };
}

export default async function ProductDetailLayout({ children, params }) {
  const { id } = await params;
  const seo = await productSeo(id);
  return (
    <>
      {seo?.json_ld ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(seo.json_ld).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      {children}
    </>
  );
}
