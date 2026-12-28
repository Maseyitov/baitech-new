// Карта сайта фронта: страницы, решения, категории, новости и товары.
// В основной /sitemap.xml с бэкенда товары ещё по старым адресам с номерами.
import { pageUrl, SITE_URL } from "@/lib/seo/meta";
import { getCategoryTree, getNews, getProductSlugs } from "@/lib/seo/serverData";
import { solutionsData } from "@/lib/solution/data";
import { categoryHref, productHref } from "@/lib/catalog/links";

// Собираем при запросе, а не при сборке: во время сборки бэкенд недоступен,
// и карта застывала без категорий и новостей. Ответы бэка в кэше на час.
export const dynamic = "force-dynamic";

const STATIC_PAGES = [
  ["/", "daily", "1.0"],
  ["/catalog", "daily", "0.9"],
  ["/kamery", "daily", "0.9"],
  ["/videonablyudenie", "daily", "0.9"],
  ["/solution", "monthly", "0.8"],
  ["/kurs-videonablyudenie", "monthly", "0.7"],
  ["/calculator", "monthly", "0.6"],
  ["/brands", "monthly", "0.6"],
  ["/brands/hikvision", "weekly", "0.8"],
  ["/brands/dahua", "weekly", "0.8"],
  ["/about", "monthly", "0.5"],
  ["/garantiya", "yearly", "0.4"],
  ["/certificates", "yearly", "0.4"],
  ["/dilleram", "yearly", "0.4"],
  ["/privacy", "yearly", "0.2"],
  ["/terms", "yearly", "0.2"],
];

const xmlEscape = (s) =>
  String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");

function flatCategories(items, out = []) {
  for (const c of items || []) {
    const count = Number(c.available_count ?? c.product_count) || 0;
    if (c?.name && count > 0) out.push(c);
    flatCategories(c.subcategories, out);
  }
  return out;
}

export async function GET() {
  const urls = STATIC_PAGES.map(([path, changefreq, priority]) => ({
    loc: pageUrl(path),
    changefreq,
    priority,
  }));

  for (const section of solutionsData) {
    urls.push({ loc: pageUrl(section.href), changefreq: "monthly", priority: "0.8" });
    for (const item of section.items || []) {
      urls.push({ loc: pageUrl(item.href), changefreq: "monthly", priority: "0.7" });
    }
  }

  const [categories, news, slugs] = await Promise.all([
    getCategoryTree(),
    getNews(),
    getProductSlugs(),
  ]);

  for (const c of flatCategories(categories)) {
    urls.push({
      loc: `${SITE_URL}${categoryHref(c)}`,
      changefreq: "daily",
      priority: "0.8",
    });
  }

  for (const n of news || []) {
    if (n?.id == null) continue;
    urls.push({ loc: pageUrl(`/news/${n.id}`), changefreq: "monthly", priority: "0.5" });
  }

  for (const slug of slugs || []) {
    urls.push({
      loc: pageUrl(productHref({ slug })),
      changefreq: "weekly",
      priority: "0.6",
    });
  }

  const seen = new Set();
  const body = urls
    .filter((u) => !seen.has(u.loc) && seen.add(u.loc))
    .map(
      (u) =>
        `<url><loc>${xmlEscape(u.loc)}</loc><changefreq>${u.changefreq}</changefreq><priority>${u.priority}</priority></url>`,
    )
    .join("\n");

  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`,
    { headers: { "Content-Type": "application/xml; charset=utf-8" } },
  );
}
