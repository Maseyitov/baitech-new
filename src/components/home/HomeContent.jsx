"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useTranslation } from "react-i18next";
import { useQuery } from "@tanstack/react-query";
import { Banner } from "./banner/Banner";
import Features from "./features/Features";
import CatalogButton from "./catalog-button/CatalogButton";
import { Recommendations } from "./recommendations/Recommendations";
import { News } from "./news/News";
import Partners from "./partners/Partners";
import PopularBrands from "@/components/home/popular-brands/PopularBrands";
import ProductCategories from "@/components/home/product-categories/ProductCategories";
import { productApi } from "@/lib/products/api/useProducts";
import { getSectionKeyByName } from "@/lib/catalog/sectionKeys";

const STORAGE_KEY = "lastSection"; // раздел: videoSurveillance / pcComponents
const NAME_KEY = "lastSectionName"; // точное название категории
const DEFAULT_SECTION = "videoSurveillance";

const normalizeListResponse = (data) => {
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
};

const findTopCategory = (categoryName, categories) => {
  const contains = (cat) =>
    cat?.name === categoryName || (cat?.subcategories || []).some(contains);
  return categories.filter((c) => c?.parent == null).find(contains);
};

const getCategoryNameByKey = (key, categories) => {
  const found = categories
    .filter((c) => c?.parent == null)
    .find((c) => getSectionKeyByName(c?.name) === key);
  return found?.name;
};

// Без Suspense: содержимое должно быть прямо в HTML, а не приходить отдельным куском
export default function HomeContent({ initial = null }) {
  const searchParams = useSearchParams();
  const { t } = useTranslation();
  const categoryName = searchParams.get("category");

  // Тот же запрос, что и в шапке, поэтому данные берутся из кэша
  const { data: categories = [] } = useQuery({
    queryKey: ["categories"],
    queryFn: productApi.getCategories,
    select: normalizeListResponse,
  });

  const [saved, setSaved] = useState(null);
  const [waitedTooLong, setWaitedTooLong] = useState(false);

  // 1. Если раздел есть в адресе, запоминаем раздел и его название
  useEffect(() => {
    if (!categoryName) return;
    const top = categories.length
      ? findTopCategory(categoryName, categories)
      : null;
    const key = getSectionKeyByName(top?.name || categoryName);
    if (!key) return;
    try {
      localStorage.setItem(STORAGE_KEY, key);
      localStorage.setItem(
        NAME_KEY,
        top?.name || getCategoryNameByKey(key, categories) || categoryName,
      );
    } catch {}
  }, [categoryName, categories]);

  // 2. Сразу читаем из памяти последний раздел и его название
  useEffect(() => {
    let key = DEFAULT_SECTION;
    let name = null;
    try {
      key = localStorage.getItem(STORAGE_KEY) || DEFAULT_SECTION;
      name = localStorage.getItem(NAME_KEY);
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage есть только в браузере: читаем после монтирования, иначе разметка разойдётся с серверной
    setSaved({ key, name });
    document.documentElement.removeAttribute("data-home-wait");
  }, [categoryName]);

  // Точное название из категорий (на случай, если сменили язык)
  const nameFromCategories = saved
    ? getCategoryNameByKey(saved.key, categories)
    : null;

  // 3. Обновляем запомненное название, когда категории загрузились
  useEffect(() => {
    if (categoryName || !nameFromCategories) return;
    try {
      localStorage.setItem(NAME_KEY, nameFromCategories);
    } catch {}
  }, [categoryName, nameFromCategories]);

  // 4. Запасной вариант для первого захода, если категории долго грузятся
  useEffect(() => {
    if (categoryName || categories.length || saved?.name) return;
    const timer = setTimeout(() => setWaitedTooLong(true), 1000);
    return () => clearTimeout(timer);
  }, [categoryName, categories.length, saved?.name]);

  // Раздел с сервера подходит, пока не выяснили, что в памяти другой раздел
  const initialName =
    initial && (!saved || saved.key === DEFAULT_SECTION)
      ? initial.categoryName
      : null;

  // Что показывать: адрес → категории → память → раздел с сервера → запасное название
  const activeCategory =
    categoryName ||
    nameFromCategories ||
    saved?.name ||
    initialName ||
    (waitedTooLong && saved
      ? saved.key === "pcComponents"
        ? t("navbar.pcComponents")
        : t("navbar.videoSurveillance")
      : null);

  if (!activeCategory) return null;

  // Данные с сервера годятся только для того же раздела
  const first = initial?.categoryName === activeCategory ? initial : null;

  return (
    <div className="home-sections">
      <Banner
        categoryName={activeCategory}
        initialBanners={initial?.banners}
      />
      <CatalogButton />
      <Features categoryName={activeCategory} />
      <Recommendations
        categoryName={activeCategory}
        initialProducts={first?.recommended}
      />
      <ProductCategories />
      <News initialNews={initial?.news} />
      <PopularBrands />
      <Partners />
    </div>
  );
}
