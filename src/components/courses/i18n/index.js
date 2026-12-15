"use client";
import { useTranslation } from "react-i18next";
import { useAcademyContent } from "@/lib/academy/api";
import ru from "./ru";
import en from "./en";
import ky from "./ky";

const DICT = { ru, en, ky };

const langOf = (i18n) =>
  (i18n.resolvedLanguage || i18n.language || "ru").split("-")[0];

/* Тексты страницы курса на текущем языке сайта.
   Язык берётся из того же i18n, что и переключатель RU / EN / KG в шапке сайта. */
export function useCourseText() {
  const { i18n } = useTranslation();
  return DICT[langOf(i18n)] || ru;
}

// Русская строка → её перевод из наших словарей (для текстов из админки,
// у которых в админке ещё нет перевода)
const zip = (map, a, b) => {
  if (typeof a === "string" && typeof b === "string") {
    if (!map.has(a)) map.set(a, b);
  } else if (Array.isArray(a) && Array.isArray(b)) {
    a.forEach((x, i) => zip(map, x, b[i]));
  }
};

const MAPS = {};
const translationMap = (code) => {
  if (MAPS[code]) return MAPS[code];
  const dict = DICT[code];
  const map = new Map();
  if (dict && dict !== ru) {
    zip(map, ru.path.steps, dict.path.steps);
    zip(map, ru.path.format, dict.path.format);
    zip(map, ru.path.get, dict.path.get);
    zip(map, ru.path.formatTitle, dict.path.formatTitle);
    zip(map, ru.path.getTitle, dict.path.getTitle);
    zip(map, ru.faq.items, dict.faq.items);
    Object.entries(dict.apply?.options || {}).forEach(([k, v]) =>
      map.set(k, v),
    );
  }
  MAPS[code] = map;
  return map;
};

/* Тексты Академии из админки (этапы, блоки, вопросы, галерея, «Ваш опыт»).
   null — пока данных нет или бэк недоступен; тогда страница берёт
   встроенные тексты из словарей. */
export function useAcademyText() {
  const { i18n } = useTranslation();
  const code = langOf(i18n);
  const map = translationMap(code);
  return useAcademyContent(code, (text) => map.get(text));
}
