import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import { solutionsData } from "@/lib/solution/data";

function sectionSeo(id) {
  const section = solutionsData.find((s) => s.id === id);
  if (!section) return null;
  const items = (section.items || []).map((i) => i.title.ru).join(", ");
  return {
    path: section.href,
    title: `${section.title.ru} в Бишкеке — проектирование и монтаж под ключ`,
    description: `${section.title.ru}${items ? `: ${items}` : ""}. Проектирование, поставка оборудования, монтаж и обслуживание под ключ в Бишкеке и по Кыргызстану.`,
  };
}

export async function generateMetadata({ params }) {
  const { id } = await params;
  const seo = sectionSeo(id);
  return seo ? pageMeta(seo) : {};
}

export default async function Layout({ children, params }) {
  const { id } = await params;
  const seo = sectionSeo(id);
  // Нет такого раздела — честный 404, а не пустая страница с кодом 200
  if (!seo) notFound();
  return (
    <>
      <JsonLd data={solutionLd(seo)} />
      {children}
    </>
  );
}
