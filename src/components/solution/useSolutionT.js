"use client";
// Переводы для страниц «Решения».
// Первый рендер всегда на русском — так он совпадает с серверным HTML (нет ошибки гидратации).
// Сразу после загрузки страница переключается на язык пользователя.
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";

export default function useSolutionT() {
  const { t } = useTranslation();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  return (key) =>
    t("solutionPages." + key, mounted ? undefined : { lng: "ru" });
}
