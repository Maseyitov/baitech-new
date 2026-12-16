// SEO новости: заголовок, описание, фото и разметка NewsArticle с бэкенда,
// рендерятся на сервере.
import { getServerJSON } from "@/lib/api/server";
import { pageMeta, pageUrl, SITE_URL } from "@/lib/seo/meta";

const newsItem = (id) =>
  getServerJSON(`/banners/banners/${encodeURIComponent(id)}/`);

const clip = (text, max = 160) => {
  const s = String(text || "").replace(/\s+/g, " ").trim();
  return s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s;
};

const firstImage = (item) => {
  const list = item?.existing_images;
  return Array.isArray(list) ? list.find((i) => i?.image)?.image : undefined;
};

export async function generateMetadata({ params }) {
  const { id } = await params;
  const item = await newsItem(id);
  if (!item?.title) return { title: "Новости", robots: { index: false, follow: true } };
  return pageMeta({
    path: `/news/${id}`,
    title: clip(item.title_ru || item.title, 70),
    description: clip(item.description_ru || item.description),
    image: firstImage(item),
  });
}

export default async function NewsLayout({ children, params }) {
  const { id } = await params;
  const item = await newsItem(id);
  const jsonLd = item?.title
    ? {
        "@context": "https://schema.org",
        "@type": "NewsArticle",
        headline: clip(item.title_ru || item.title, 110),
        description: clip(item.description_ru || item.description),
        ...(firstImage(item) ? { image: [firstImage(item)] } : {}),
        ...(item.created_at ? { datePublished: item.created_at } : {}),
        mainEntityOfPage: pageUrl(`/news/${id}`),
        publisher: { "@id": `${SITE_URL}/#organization` },
        author: { "@id": `${SITE_URL}/#organization` },
      }
    : null;
  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
      ) : null}
      {children}
    </>
  );
}
