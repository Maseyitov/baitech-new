// Данные для первого HTML с сервера: товары, категории, новости и баннеры.
// Поисковики видят их сразу, а браузер потом обновляет обычными запросами.
// Ответы бэка большие (до 1,7 МБ), поэтому в кэше храним только нужные поля.
import { unstable_cache } from "next/cache";
import { getServerJSON } from "@/lib/api/server";
import { localize } from "@/lib/api/localize";
import { getSectionKeyByName } from "@/lib/catalog/sectionKeys";
import {
  getRecommendCategory,
  getSectionIds,
  pickRecommended,
} from "@/lib/products/recommended";

const HOUR = 3600;
const TIMEOUT = 10000;

const asList = (data) =>
  Array.isArray(data) ? data : Array.isArray(data?.results) ? data.results : [];

const clip = (text, max) => {
  const s = String(text || "").trim();
  return s.length > max ? `${s.slice(0, max).trimEnd()}…` : s;
};

// Бэк не ответил — ошибка, чтобы пустой ответ не попал в кэш на час
async function load(path) {
  const data = await getServerJSON(path, { revalidate: 0, timeout: TIMEOUT });
  if (data === null) throw new Error(`Нет ответа бэкенда: ${path}`);
  return data;
}

const cached = (name, fn) => {
  const run = unstable_cache(fn, ["seo-data-v1", name], { revalidate: HOUR });
  return (...args) => run(...args).catch(() => null);
};

const slimCategory = (c) => ({
  id: c.id,
  name: c.name,
  parent: c.parent ?? null,
  image: c.image || null,
  product_count: c.product_count,
  available_count: c.available_count,
  subcategories: (c.subcategories || c.children || []).map(slimCategory),
});

// Поля, которые нужны карточке товара (components/ui/card/Card.jsx)
const slimProduct = (raw) => {
  const p = localize(raw);
  const image = p.existing_images?.find((i) => i?.image)?.image;
  return {
    id: p.id,
    article: p.article,
    name: p.name,
    price: p.price,
    discount: p.discount,
    bonus: p.bonus,
    bonus_price: p.bonus_price,
    description: clip(p.description, 200),
    brand: p.brand,
    category: p.category,
    is_available: p.is_available,
    is_recommended: p.is_recommended,
    unit: p.unit,
    roll_length: p.roll_length,
    max_quantity: p.max_quantity,
    existing_images: image ? [{ image }] : [],
  };
};

export const getCategoryTree = cached("categories", async () =>
  asList(await load("/products/categories/")).map(slimCategory),
);

// Первая страница товаров категории (или всего каталога, если name пустой)
export const getCategoryProducts = cached("category-products", async (name) =>
  asList(
    await load(
      `/products/products/${name ? `?category=${encodeURIComponent(name)}` : ""}`,
    ),
  ).map(slimProduct),
);

const getStarred = cached("starred", async () =>
  asList(await load("/products/recommended/?limit=48&fill=0")).map(slimProduct),
);

export const getNews = cached("news", async () =>
  asList(await load("/banners/banners/?category=event")).map((raw) => {
    const n = localize(raw);
    return {
      id: n.id,
      title: n.title,
      description: clip(n.description, 200),
      category_display: n.category_display,
      existing_images: n.existing_images || [],
    };
  }),
);

const getMainBanners = cached("main-banners", async () =>
  asList(await load("/banners/banners/?category=main")).map((raw) => {
    const b = localize(raw);
    return {
      id: b.id,
      title: b.title,
      existing_images: b.existing_images || [],
    };
  }),
);

export function findCategoryTrail(tree, matcher, trail = []) {
  for (const node of tree || []) {
    const next = [...trail, node];
    if (matcher(node)) return next;
    const found = findCategoryTrail(node.subcategories, matcher, next);
    if (found) return found;
  }
  return null;
}

// Главная: раздел (по умолчанию «Видеонаблюдение»), баннеры, рекомендации, новости
export async function getHomeData(requestedCategory) {
  const [categories, starred, news, banners] = await Promise.all([
    getCategoryTree(),
    getStarred(),
    getNews(),
    getMainBanners(),
  ]);
  const categoryName =
    requestedCategory ||
    categories?.find((c) => getSectionKeyByName(c.name) === "videoSurveillance")
      ?.name;
  if (!categoryName) return null;

  const products = await getCategoryProducts(
    getRecommendCategory(categoryName, categories),
  );
  return {
    categoryName,
    banners,
    news,
    recommended: pickRecommended({
      starred,
      sectionIds: getSectionIds(categories, categoryName),
      products,
    }),
  };
}
