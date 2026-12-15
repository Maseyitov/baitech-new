"use client";
import { useQuery } from "@tanstack/react-query";
import { $api } from "@/lib/api/client";

// Тексты «Академии БайТех» из админки бэкенда (Академия: этапы, блоки,
// вопросы, галерея). Пустой перевод бэк заменяет русским текстом.
const API_LANG = { ru: "ru", en: "en", ky: "ky", kg: "ky" };

export const academyApi = {
  getPage: async (lang, { signal } = {}) => {
    const { data } = await $api.get("products/academy/", {
      params: { lang },
      signal,
    });
    return data;
  },

  // { name, phone, experience, website } → 201 { ok, message }
  // 400 { name: [...], phone: [...] }, 429 { detail }
  apply: (body) => $api.post("products/academy/apply/", body),
};

const pageQuery = (lang) => ({
  queryKey: ["academy", lang],
  queryFn: ({ signal }) => academyApi.getPage(lang, { signal }),
  staleTime: 5 * 60 * 1000,
  retry: 1,
});

const useAcademyPage = (lang, enabled = true) =>
  useQuery({ ...pageQuery(lang), enabled });

const asList = (value) => (Array.isArray(value) ? value : []);

const normalize = (data) => ({
  steps: asList(data?.steps).map((s) => [s?.title ?? "", s?.text ?? ""]),
  format: asList(data?.blocks_by_key?.format?.items),
  formatTitle: data?.blocks_by_key?.format?.title || "",
  get: asList(data?.blocks_by_key?.benefits?.items),
  getTitle: data?.blocks_by_key?.benefits?.title || "",
  faq: asList(data?.faq).map((f) => [f?.question ?? "", f?.answer ?? ""]),
  gallery: asList(data?.gallery)
    .filter((g) => g?.img || g?.thumb)
    .map((g) => ({
      id: g.id,
      name: g.name || "",
      thumb: g.thumb || g.img,
      full: g.img || g.thumb,
    })),
  options: asList(data?.experience_options).filter(Boolean),
});

/*
 * Контент Академии на языке сайта.
 * lang — язык сайта (ru | en | ky), translate(ruText) — наш перевод
 * русской строки или undefined.
 *
 * Если в админке перевода нет, бэк отдаёт русский текст. Тогда берём наш
 * перевод этой же русской строки (он есть, пока текст в админке не меняли),
 * а если его нет — показываем то, что прислал бэк.
 *
 * Возвращает null, пока данных нет или бэк недоступен: страница остаётся
 * на встроенных текстах.
 */
export function useAcademyContent(lang, translate) {
  const apiLang = API_LANG[lang] || "ru";
  const isRu = apiLang === "ru";
  const current = useAcademyPage(apiLang);
  const russian = useAcademyPage("ru", !isRu);

  if (!current.data || (!isRu && !russian.data)) return null;

  const cur = normalize(current.data);
  if (isRu) return { ...cur, optionValues: cur.options };

  const ru = normalize(russian.data);
  const pick = (text, ruText) =>
    text && ruText !== undefined && text === ruText
      ? (translate(ruText) ?? text)
      : text;
  const pickList = (list, ruList) => list.map((x, i) => pick(x, ruList[i]));
  const pickPairs = (list, ruList) =>
    list.map(([a, b], i) => [pick(a, ruList[i]?.[0]), pick(b, ruList[i]?.[1])]);

  return {
    steps: pickPairs(cur.steps, ru.steps),
    format: pickList(cur.format, ru.format),
    formatTitle: pick(cur.formatTitle, ru.formatTitle),
    get: pickList(cur.get, ru.get),
    getTitle: pick(cur.getTitle, ru.getTitle),
    faq: pickPairs(cur.faq, ru.faq),
    gallery: cur.gallery.map((g, i) => ({
      ...g,
      name: pick(g.name, ru.gallery[i]?.name),
    })),
    // Показываем перевод, а менеджеру уходит русский вариант
    options: pickList(cur.options, ru.options),
    optionValues: ru.options.length === cur.options.length ? ru.options : cur.options,
  };
}
