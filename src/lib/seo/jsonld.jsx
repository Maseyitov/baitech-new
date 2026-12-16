import { SITE_URL, pageUrl } from "@/lib/seo/meta";
import { solutionsData } from "@/lib/solution/data";

const ORG = { "@id": `${SITE_URL}/#organization` };

export function JsonLd({ data }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export function breadcrumbLd(crumbs) {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Главная", path: "/" }, ...crumbs].map(
      (c, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: c.name,
        item: pageUrl(c.path),
      }),
    ),
  };
}

export function pageLd(crumbs, extra = []) {
  return {
    "@context": "https://schema.org",
    "@graph": [...extra, breadcrumbLd(crumbs)],
  };
}

export function findSolution(path) {
  const clean = path.replace(/\/+$/, "");
  const [, , sectionId] = clean.split("/");
  const section = solutionsData.find((s) => s.id === sectionId);
  const item = section?.items?.find((i) => i.href === clean);
  return { section, item };
}

export function solutionLd({ path, title, description }) {
  const { section, item } = findSolution(path);
  const crumbs = [{ name: "Решения", path: "/solution" }];
  if (section) crumbs.push({ name: section.title.ru, path: section.href });
  if (item) crumbs.push({ name: item.title.ru, path: item.href });

  const service = {
    "@type": "Service",
    "@id": `${pageUrl(path)}#service`,
    name: item?.title.ru || section?.title.ru || title,
    serviceType: section?.title.ru,
    description,
    url: pageUrl(path),
    provider: ORG,
    areaServed: [
      { "@type": "City", name: "Бишкек" },
      { "@type": "Country", name: "Кыргызстан" },
    ],
  };
  if (!item && section?.items?.length) {
    service.hasOfferCatalog = {
      "@type": "OfferCatalog",
      name: section.title.ru,
      itemListElement: section.items.map((i) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: i.title.ru,
          url: pageUrl(i.href),
        },
      })),
    };
  }
  return pageLd(crumbs, [service]);
}
