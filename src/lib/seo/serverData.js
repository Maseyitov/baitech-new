// Данные для первого HTML с сервера: товары, категории, новости и баннеры.
// Поисковики видят их сразу, а браузер потом обновляет обычными запросами.
// Ответы бэка большие (до 1,7 МБ), поэтому в кэше храним только нужные поля.
import { unstable_cache } from "next/cache";
import { getServerJSON } from "@/lib/api/server";
import { localize } from "@/lib/api/localize";
import { getDistinctNames } from "@/lib/seo/productMeta";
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
  const run = unstable_cache(fn, ["seo-data-v2", name], { revalidate: HOUR });
  return (...args) => run(...args).catch(() => null);
};

const slimCategory = (c) => ({
  id: c.id,
  name: c.name,
  slug: c.slug,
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
    slug: p.slug,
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

// Страница товаров категории (или всего каталога, если name пустой),
// как её режет бэкенд: { count, products }
const getBackendPage = cached("category-page", async (name, page) => {
  const params = new URLSearchParams();
  if (name) params.set("category", name);
  if (page > 1) params.set("page", String(page));
  const query = params.toString();
  const data = await load(`/products/products/${query ? `?${query}` : ""}`);
  const products = asList(data).map(slimProduct);
  return { count: data?.count ?? products.length, products };
});

export const getCategoryProducts = async (name) =>
  (await getBackendPage(name, 1))?.products ?? null;

// Страница каталога из size товаров. У бэкенда страницы другого размера,
// поэтому нужный кусок иногда лежит на стыке двух его страниц.
export async function getCatalogPage(name, page, size) {
  const first = await getBackendPage(name, 1);
  if (!first?.products.length) return null;

  const totalPages = Math.ceil(first.count / size);
  if (page > totalPages) {
    return { totalPages, firstProducts: first.products, products: [] };
  }

  const step = first.products.length;
  const start = (page - 1) * size;
  const end = Math.min(start + size, first.count);
  const from = Math.floor(start / step);
  const to = Math.floor((end - 1) / step);
  const parts = await Promise.all(
    Array.from({ length: to - from + 1 }, (_, i) =>
      from + i === 0 ? first : getBackendPage(name, from + i + 1),
    ),
  );
  if (parts.some((part) => !part)) return null;
  return {
    totalPages,
    firstProducts: first.products,
    products: parts
      .flatMap((part) => part.products)
      .slice(start - from * step, end - from * step),
  };
}

const minPrice = (products) => {
  const prices = products
    .filter((p) => p.is_available)
    .map((p) => Number(p.price))
    .filter((n) => n > 0);
  return prices.length ? Math.min(...prices) : null;
};

// Самая низкая цена товара в наличии: читаем категорию целиком
export const getCategoryMinPrice = cached("category-min-price", async (name) => {
  const pathFor = (page) =>
    `/products/products/?category=${encodeURIComponent(name)}&page=${page}`;
  const first = await load(pathFor(1));
  const items = asList(first);
  if (!items.length) return null;
  const pages = Math.ceil((first?.count ?? items.length) / items.length);
  const rest = await Promise.all(
    Array.from({ length: pages - 1 }, (_, i) => load(pathFor(i + 2))),
  );
  return minPrice([...items, ...rest.flatMap(asList)]);
});

const getProduct = cached("product", async (id) =>
  slimProduct(await load(`/products/products/${id}/`)),
);

// Товары по id в том же порядке; снятые с продажи и без цены пропускаем
export const getProductsByIds = async (ids) =>
  (await Promise.all(ids.map((id) => getProduct(id)))).filter(
    (p) => p?.is_available && Number(p.price) > 0,
  );

export const getBrandCount = cached(
  "brand-count",
  async (brandId) =>
    (await load(`/products/products/?brand=${brandId}`))?.count || null,
);

async function loadAllProducts() {
  const pathFor = (page) => `/products/products/?light=1&page_size=500&page=${page}`;
  const first = await load(pathFor(1));
  const items = asList(first);
  const pages = items.length ? Math.ceil((first?.count ?? 0) / items.length) : 0;
  const rest = await Promise.all(
    Array.from({ length: Math.max(pages - 1, 0) }, (_, i) => load(pathFor(i + 2))),
  );
  return [...items, ...rest.flatMap(asList)];
}

// Адреса всех товаров для карты сайта
export const getProductSlugs = cached("product-slugs", async () =>
  (await loadAllProducts())
    .filter((p) => p.slug && p.is_available)
    .map((p) => p.slug),
);

// Названия для заголовков, которые иначе совпали бы у похожих товаров: { id: название }
export const getDistinctProductNames = cached("distinct-product-names", async () =>
  getDistinctNames(await loadAllProducts()),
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
