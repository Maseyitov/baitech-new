import { $api } from "@/lib/api/client";

// Режимы товара в рекомендациях (бэкенд: products/admin/reco)
export const RECO_TOP = "top";
export const RECO_NORMAL = "";
export const RECO_HIDDEN = "exact";

// На главной в блоке «Рекомендуем» видно столько ★ в каждом разделе
export const RECO_HOME_LIMIT = 12;

const PAGE_SIZE = 200;
const MAX_PAGES = 25;

export const recoApi = {
  // 200 — суперадмин, 401/403 — нет. Заодно счётчики
  stats: async () => {
    const { data } = await $api.get("products/admin/reco/stats/", {
      _keepAuth: true,
    });
    return data;
  },

  list: async ({ mode = "all", q = "", page = 1, pageSize = 50 } = {}) => {
    const params = { mode, page, page_size: pageSize };
    if (q) params.q = q;
    const { data } = await $api.get("products/admin/reco/", { params });
    return data;
  },

  // Все товары режима (★ или ⊘ вручную) — их немного, грузим страницами
  listAll: async (mode) => {
    const all = [];
    for (let page = 1; page <= MAX_PAGES; page += 1) {
      const data = await recoApi.list({ mode, page, pageSize: PAGE_SIZE });
      const results = Array.isArray(data?.results) ? data.results : [];
      all.push(...results);
      if (!results.length || all.length >= Number(data?.count || 0)) break;
    }
    return all;
  },

  setMode: async (id, mode) => {
    const { data } = await $api.patch(`products/admin/reco/${id}/`, { mode });
    return data;
  },

  setMany: async (ids, mode) => {
    const { data } = await $api.post("products/admin/reco/set/", { ids, mode });
    return data;
  },
};
