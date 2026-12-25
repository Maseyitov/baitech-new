import { $api, isLoggedIn } from "@/lib/api/client";
import { sortCategoriesByCompanyOrder } from "../categoryOrder";
import { getDealerPrice } from "@/lib/dealer/price";
const apiClient = $api;

const normalizeListResponse = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
};

// Порядок категорий (под работу компании) — в src/lib/products/categoryOrder.js
const sortCategoriesTree = (items) => sortCategoriesByCompanyOrder(items);

// Лёгкая версия товара — то, что нужно для поиска, подсказок И каталога
// (каталог теперь тоже строится по этому списку).
// Тяжёлые поля (characteristics, описания на других языках) отбрасываем,
// чтобы меньше хранить в памяти и чтобы Fuse работал быстрее.
const toSearchItem = (p) => ({
  id: p.id,
  slug: p.slug,
  name: p.name,
  name_ru: p.name_ru,
  name_ky: p.name_ky,
  name_en: p.name_en,
  article: p.article,
  price: p.price,
  discount: p.discount,
  bonus: p.bonus, // для «N бонусов» на карточке
  bonus_price: p.bonus_price, // для товаров только за баллы
  dealer_price: getDealerPrice(p), // только у дилерского аккаунта
  description: p.description, // для вида «список» и «подробно»
  brand: p.brand,
  category: p.category,
  is_available: p.is_available,
  is_recommended: p.is_recommended, // ★ «Рекомендуем» из админки
  // Единицы продажи: "m" — на метры (кабель), "pcs" — штуки; бухта; лимит в корзине
  unit: p.unit,
  roll_length: p.roll_length,
  max_quantity: p.max_quantity,
  image: p.existing_images?.[0]?.image || null,
  // Характеристики для фильтров каталога (когда бэк начнёт их отдавать):
  // { resolution: "4mp", connection: ["wifi", "poe"] }
  attributes: p.attributes,
});

const SEARCH_POOL_URL = "products/products/search/";
const POOL_PAGE_SIZE = 500;
// Бэкенд может урезать page_size (сейчас отдаёт по 60), тогда страниц
// десятки. Грузим их пачками и с повтором, иначе сервер отвечает 502,
// а пропавшие страницы молча выпадают из поиска.
const PAGE_CONCURRENCY = 6;

const fetchWithRetry = async (fetchPage, page, signal) => {
  try {
    return await fetchPage(page);
  } catch (error) {
    if (signal?.aborted) throw error;
    await new Promise((resolve) => setTimeout(resolve, 600));
    return fetchPage(page);
  }
};

// Остальные страницы после первой: [2..totalPages], не больше
// PAGE_CONCURRENCY запросов одновременно. Порядок результатов сохраняется.
const fetchRestPages = async (first, fetchPage, { signal, tolerant } = {}) => {
  const firstResults = normalizeListResponse(first);
  if (!first?.next || firstResults.length === 0) return firstResults;

  const totalPages = Math.ceil((first.count || 0) / firstResults.length);
  const pages = Array.from({ length: Math.max(totalPages - 1, 0) }, (_, i) => i + 2);
  const results = new Array(pages.length);
  let cursor = 0;

  const worker = async () => {
    while (cursor < pages.length) {
      const index = cursor++;
      try {
        const data = await fetchWithRetry(fetchPage, pages[index], signal);
        results[index] = normalizeListResponse(data);
      } catch (error) {
        if (!tolerant || signal?.aborted) throw error;
        results[index] = [];
      }
    }
  };

  await Promise.all(
    Array.from({ length: Math.min(PAGE_CONCURRENCY, pages.length) }, worker),
  );
  return [...firstResults, ...results.flat()];
};

// Готовый лёгкий список с нашего сервера: один запрос вместо ~50.
// Вошедшим не подходит: дилерскую цену бэкенд отдаёт только по их токену.
// null — сервер не смог, тогда собираем список сами.
const fetchReadyPool = async (signal) => {
  if (isLoggedIn()) return null;
  try {
    const lang = localStorage.getItem("language") || "ru";
    const res = await fetch(
      `/forms/catalog-pool/?lang=${encodeURIComponent(lang)}`,
      { signal },
    );
    const items = res.ok ? await res.json() : null;
    return Array.isArray(items) && items.length > 0 ? items : null;
  } catch (error) {
    if (signal?.aborted) throw error;
    return null;
  }
};

export const productApi = {
  search: async (query) => {
    const { data } = await apiClient.get("products/products/search/", {
      params: { q: query },
    });
    return data;
  },

  // Рекомендованные (★) товары, порядок задаёт бэкенд. fill=0 — только ★,
  // без добивки новыми товарами
  getRecommended: async ({ limit = 12, fill = 1 } = {}) => {
    const { data } = await apiClient.get("products/recommended/", {
      params: { limit, fill },
    });
    return normalizeListResponse(data);
  },

  getAll: async (params = {}) => {
    // Убираем пустые значения чтобы не слать ?search=&category=
    const cleanParams = Object.fromEntries(
      Object.entries(params).filter(
        ([_, v]) => v !== "" && v !== null && v !== undefined,
      ),
    );
    const { data } = await apiClient.get("products/products/", {
      params: cleanParams,
    });
    return data;
  },

  // Все товары для поиска одним запросом (через page_size).
  // Возвращает массив лёгких товаров (см. toSearchItem).
  getSearchPool: async ({ signal } = {}) => {
    const ready = await fetchReadyPool(signal);
    if (ready) return ready;

    const fetchPage = (page) =>
      apiClient
        .get(SEARCH_POOL_URL, {
          params: { page, page_size: POOL_PAGE_SIZE },
          signal,
        })
        .then((r) => r.data);

    const first = await fetchWithRetry(fetchPage, 1, signal);
    const all = await fetchRestPages(first, fetchPage, {
      signal,
      tolerant: true,
    });

    return all.map(toSearchItem);
  },

  // id всех товаров категории по мнению бэкенда. Бэк собирает в общие
  // категории («Цилиндрические IP-камеры») товары из одноимённых брендовых
  // подкатегорий, а у самого товара указана только брендовая.
  getCategoryProductIds: async (categoryName, { signal } = {}) => {
    const fetchPage = (page) =>
      apiClient
        .get("products/products/", {
          params: { category: categoryName, page, page_size: POOL_PAGE_SIZE },
          signal,
        })
        .then((r) => r.data);

    const first = await fetchWithRetry(fetchPage, 1, signal);
    const all = await fetchRestPages(first, fetchPage, { signal });
    return all.map((p) => String(p.id));
  },

  // Фильтры категории: { attributes: [{ slug, name, values: [{ slug, name }] }] }.
  // Пока на бэке нет эндпоинта — возвращаем null, и каталог использует
  // встроенный список характеристик (catalogFilterLogic.js).
  getCategoryFilters: async (categoryId) => {
    try {
      const { data } = await apiClient.get(
        `products/categories/${categoryId}/filters/`,
      );
      return data && Array.isArray(data.attributes) ? data : null;
    } catch (error) {
      if (error?.response?.status === 404) return null;
      console.warn("Фильтры категории недоступны:", error?.message);
      return null;
    }
  },

  getSimilar: async (productId) => {
    const response = await apiClient.get("/products/products/", {
      params: { similar_features: productId },
    });
    return response.data;
  },

  getByBrand: async (brandId, page = 1) => {
    const response = await apiClient.get("/products/products/", {
      params: { brand: brandId, page },
    });
    return response.data;
  },

  getByCategory: async (category, page = 1) => {
    const response = await apiClient.get("/products/products/", {
      params: { category, page },
    });
    return response.data;
  },

  getByArticle: async (article) => {
    const response = await apiClient.get("/products/products/", {
      params: { article },
    });
    return response.data;
  },

  getByPrice: async (price, page = 1) => {
    const response = await apiClient.get("/products/products/", {
      params: { price, page },
    });
    return response.data;
  },

  getById: async (id) => {
    const { data } = await apiClient.get(`products/products/${id}/`);
    return data;
  },

  delete: async (id) => {
    const { data } = await apiClient.delete(`products/products/${id}/`);
    return data;
  },

  patch: async (id, payload) => {
    const { data } = await apiClient.patch(`products/products/${id}/`, payload);
    return data;
  },

  changeAvailability: async (id, is_available) => {
    const { data } = await apiClient.patch(
      `products/products/${id}/availability/`,
      { is_available },
    );
    return data;
  },

  getCategories: async () => {
    const { data } = await apiClient.get("products/categories/");
    if (Array.isArray(data)) return sortCategoriesTree(data);
    if (Array.isArray(data?.results)) {
      return { ...data, results: sortCategoriesTree(data.results) };
    }
    return data;
  },

  getBrands: async () => {
    const { data } = await apiClient.get("products/brands/");
    return data;
  },

  create: async (payload) => {
    const { data } = await apiClient.post("products/products/", payload);
    return data;
  },

  createCategory: async (payload) => {
    const { data } = await apiClient.post("products/categories/", payload);
    return data;
  },

  createBrand: async (payload) => {
    const { data } = await apiClient.post("products/brands/", payload);
    return data;
  },

  deleteCategory: async (id) => {
    const { data } = await apiClient.delete(`products/categories/${id}/`);
    return data;
  },

  deleteBrand: async (id) => {
    const { data } = await apiClient.delete(`products/brands/${id}/`);
    return data;
  },
};
