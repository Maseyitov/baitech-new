"use client";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useHydrated } from "@/lib/useHydrated";

// useTranslation для компонентов внутри <Suspense>. Они оживают позже остальной
// страницы, когда язык посетителя уже включён, а разметка с сервера — русская.
// Пока компонент оживает, отдаём русский текст, сразу после — нужный язык
// (иначе React пересоздаёт страницу, ошибка #418).
export function useHydratedTranslation() {
  const { t, i18n } = useTranslation();
  const hydrated = useHydrated();
  const ruT = useMemo(() => i18n.getFixedT("ru"), [i18n]);
  return {
    t: hydrated ? t : ruT,
    lang: hydrated ? (i18n.language || "ru").split("-")[0] : "ru",
  };
}
