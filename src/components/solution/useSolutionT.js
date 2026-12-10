"use client";
// Переводы для страниц «Решения».
// Первый рендер всегда на русском — так он совпадает с серверным HTML (нет ошибки гидратации).
// Сразу после загрузки страница переключается на язык пользователя.
import { useTranslation } from "react-i18next";
import { useHydrated } from "@/lib/useHydrated";

export default function useSolutionT() {
  const { t } = useTranslation();
  const mounted = useHydrated();
  return (key) =>
    t("solutionPages." + key, mounted ? undefined : { lng: "ru" });
}
