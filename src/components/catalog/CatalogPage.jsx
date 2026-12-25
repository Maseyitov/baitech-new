"use client";
import { useCallback, useState, useMemo, useEffect, useRef } from "react";
import { useQuery, useQueries } from "@tanstack/react-query";
import { useParams, useSearchParams, useRouter } from "next/navigation";
import { useProducts } from "@/lib/products/hooks/hooks";
import { productApi } from "@/lib/products/api/useProducts";
import styles from "./CatalogPage.module.scss";
import CatalogSelect from "./CatalogSelect";
import {
  SORT_KEYS,
  RELEVANCE_SORT,
  DEFAULT_SORT,
  PAGE_SIZE_OPTIONS,
  DEFAULT_PAGE_SIZE,
  VIEW_MODES,
  isValidSort,
  parsePageSize,
  sortProducts,
  filterByPrice,
  getTotalPages,
  clampPage,
  paginate,
} from "@/lib/catalog/catalogListing";
import { loadCatalogPrefs, saveCatalogPrefs } from "@/lib/catalog/catalogPrefs";
import {
  LayoutGrid,
  List,
  AlignJustify,
  ChevronDown,
  Search,
  ChevronRight,
  ChevronLeft,
  SlidersHorizontal,
  X,
  Check,
} from "lucide-react";
import CatalogRowCard from "./CatalogRowCard";
import Card from "../ui/card/Card";
import { CategoryTiles, BrandTiles } from "./CategoryTiles";
import { catalogUrl, categoryHref, findCategory } from "@/lib/catalog/links";
import {
  getCategoryBrandKey,
  getLogoByKey,
  getBrandLogo,
  getBrandLogoKey,
} from "./brandLogos";
import { FilterSection, CheckboxList, LinkList } from "./CatalogFilters";
import {
  BRAND_SLUG,
  ATTR_PARAM_PREFIX,
  getProductAttributes,
  parseSelectedFilters,
  paramNameFor,
  countSelected,
  matchesFilters,
  buildAttributeGroups,
  countValues,
} from "./catalogFilterLogic";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  searchProducts,
  buildCategoryNameMap,
  buildBrandNameMap,
} from "@/lib/products/search";
import { useSearchProductsPool } from "@/lib/products/hooks/useSearchProductsPool";
import { buildCategoryFix } from "@/lib/catalog/categoryFix";

const CATALOG_TEXTS = {
  ru: {
    home: "Главная",
    catalog: "Каталог",
    loading: "Загрузка...",
    filterTitle: "Фильтры",
    subcategories: "Подкатегории",
    category: "Категория",
    categorySearch: "Поиск категории...",
    brand: "Бренд",
    brandSearch: "Поиск бренда...",
    price: "Цена",
    from: "От",
    to: "До",
    show: "Показать",
    reset: "Сбросить",
    notFound: "Товары не найдены",
    notMatched: "Ничего не найдено",
    prev: "Назад",
    next: "Вперед",
    filters: "Фильтры",
    apply: "Применить",
    closeFilters: "Закрыть фильтры",
    activeFilters: "активных фильтра",
    sortLabel: "Сортировка",
    sort_new: "Сначала новинки",
    sort_price_asc: "Цена: сначала дешёвые",
    sort_price_desc: "Цена: сначала дорогие",
    sort_name_asc: "По алфавиту: А–Я",
    sort_name_desc: "По алфавиту: Я–А",
    sort_relevance: "По релевантности",
    perPageLabel: "Товаров на странице",
    perPage: "на странице",
    found: "Найдено",
    collapse: "Скрыть категории",
    expand: "Показать категории",
    searchResults: "Результаты поиска",
    showMore: "Показать ещё",
    showLess: "Свернуть",
    clearFilter: "Сбросить фильтр",
    characteristics: "Характеристики",
  },
  en: {
    home: "Home",
    catalog: "Catalog",
    loading: "Loading...",
    filterTitle: "Filters",
    subcategories: "Subcategories",
    category: "Category",
    categorySearch: "Search category...",
    brand: "Brand",
    brandSearch: "Search brand...",
    price: "Price",
    from: "From",
    to: "To",
    show: "Show",
    reset: "Reset",
    notFound: "No products found",
    notMatched: "Nothing found",
    prev: "Previous",
    next: "Next",
    filters: "Filters",
    apply: "Apply",
    closeFilters: "Close filters",
    activeFilters: "active filters",
    sortLabel: "Sort",
    sort_new: "Newest first",
    sort_price_asc: "Price: low to high",
    sort_price_desc: "Price: high to low",
    sort_name_asc: "Name: A–Z",
    sort_name_desc: "Name: Z–A",
    sort_relevance: "Most relevant",
    perPageLabel: "Items per page",
    perPage: "per page",
    found: "Found",
    collapse: "Hide categories",
    expand: "Show categories",
    searchResults: "Search results",
    showMore: "Show more",
    showLess: "Show less",
    clearFilter: "Clear filter",
    characteristics: "Specifications",
  },
  ky: {
    home: "Башкы бет",
    catalog: "Каталог",
    loading: "Жүктөлүүдө...",
    filterTitle: "Фильтрлер",
    subcategories: "Подкатегориялар",
    category: "Категория",
    categorySearch: "Категория издөө...",
    brand: "Бренд",
    brandSearch: "Бренд издөө...",
    price: "Баа",
    from: "Баштап",
    to: "Чейин",
    show: "Көрсөтүү",
    reset: "Тазалоо",
    notFound: "Товарлар табылган жок",
    notMatched: "Эч нерсе табылган жок",
    prev: "Артка",
    next: "Алга",
    filters: "Фильтрлер",
    apply: "Колдонуу",
    closeFilters: "Жабуу",
    activeFilters: "активдүү фильтр",
    sortLabel: "Иреттөө",
    sort_new: "Адегенде жаңылары",
    sort_price_asc: "Баасы: арзанынан",
    sort_price_desc: "Баасы: кымбатынан",
    sort_name_asc: "Алфавит боюнча: А–Я",
    sort_name_desc: "Алфавит боюнча: Я–А",
    sort_relevance: "Ылайыктуулугу боюнча",
    perPageLabel: "Бир беттеги товарлар",
    perPage: "бетте",
    found: "Табылды",
    collapse: "Категорияларды жашыруу",
    expand: "Категорияларды көрсөтүү",
    searchResults: "Издөө натыйжалары",
    showMore: "Дагы көрсөтүү",
    showLess: "Жыйноо",
    clearFilter: "Фильтрди тазалоо",
    characteristics: "Мүнөздөмөлөр",
  },
};

// Разделы слева, которых нет на Дельте. Поставь false, чтобы убрать раздел.
// «Подкатегории» полезны на последнем уровне, где плиток уже нет.
// «Категория» повторяет кнопку «Каталог» и хлебные крошки.
const SHOW_SUBCATEGORIES_FILTER = true;
const SHOW_ROOT_CATEGORIES_FILTER = true;

// Название категории для показа (чистое, если есть)
const label = (category) => category?.displayName || category?.name || "";

// Основа первого слова названия: «Цилиндрические IP-камеры» → «цилиндрическ»,
// «Купольные» → «купольн». По ней ищем товары в названии
// («IP камера цилиндрическая …»), если у категории нет своих товаров.
const getNameStem = (name) => {
  const first = String(name || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .split(/[\s\-–(]+/)
    .find((word) => /^[а-яa-z]{5,}/.test(word));
  if (!first) return null;
  const stem = first.replace(/(ые|ие|ая|яя|ий|ый|ой|ое|ее|ы|и)$/, "");
  return stem.length >= 5 ? stem : null;
};

const sanitizePriceParam = (value, fallback) => {
  if (value === null || value === "") return fallback;
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
};

const clampPrice = (value, min, max) => Math.min(Math.max(value, min), max);
const findCategoryPath = (tree, name, trail = []) => {
  for (const node of tree || []) {
    const next = [...trail, node];
    if (node.name === name) return next;
    const found = findCategoryPath(node.subcategories, name, next);
    if (found) return found;
  }
  return null;
};
const getPaginationItems = (currentPage, totalPages) => {
  if (totalPages <= 7)
    return Array.from({ length: totalPages }, (_, idx) => idx + 1);
  if (currentPage <= 4) return [1, 2, 3, 4, "ellipsis", totalPages];
  if (currentPage >= totalPages - 3)
    return [
      1,
      "ellipsis",
      totalPages - 3,
      totalPages - 2,
      totalPages - 1,
      totalPages,
    ];
  return [
    1,
    "ellipsis",
    currentPage - 1,
    currentPage,
    currentPage + 1,
    "ellipsis",
    totalPages,
  ];
};

function MobileFilterSheet({
  isOpen,
  onClose,
  tr,
  subcategories,
  categories,
  filteredCategories,
  cat,
  bnd,
  categorySearch,
  setCategorySearch,
  brandSource,
  brandOptions,
  attributeGroups,
  selected,
  brandSearch,
  setBrandSearch,
  priceRange,
  sliderMaxPrice,
  PRICE_MIN_LIMIT,
  PRICE_STEP,
  handleReset,
  hasActiveFilters,
  activeFilterCount,
  router,
  searchParams,
  toUrl,
}) {
  const sheetRef = useRef(null);
  const dragStartY = useRef(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [activeSection, setActiveSection] = useState(null);

  // Локальный черновик выбора — не меняет URL пока не нажат «Применить»
  const [draftCat, setDraftCat] = useState(cat);
  // Черновик галочек: { brand: ["1","5"], resolution: ["4mp"], ... }
  const [draftFilters, setDraftFilters] = useState(selected);
  const [draftPrice, setDraftPrice] = useState({
    min: priceRange.min,
    max: priceRange.max,
  });

  // При каждом открытии черновик начинается с текущих фильтров
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen !== wasOpen) {
    setWasOpen(isOpen);
    if (isOpen) {
      setDraftCat(cat);
      setDraftFilters(selected);
      setDraftPrice({ min: priceRange.min, max: priceRange.max });
    }
  }

  const draftProgressLeft =
    ((draftPrice.min - PRICE_MIN_LIMIT) /
      Math.max(1, sliderMaxPrice - PRICE_MIN_LIMIT)) *
    100;
  const draftProgressRight =
    ((draftPrice.max - PRICE_MIN_LIMIT) /
      Math.max(1, sliderMaxPrice - PRICE_MIN_LIMIT)) *
    100;

  const toggleDraft = (slug, value) =>
    setDraftFilters((prev) => {
      const list = prev[slug] || [];
      const next = list.includes(value)
        ? list.filter((v) => v !== value)
        : [...list, value];
      return { ...prev, [slug]: next };
    });

  const hasDraftChanges =
    draftCat !== cat ||
    JSON.stringify(draftFilters) !== JSON.stringify(selected) ||
    draftPrice.min !== priceRange.min ||
    draftPrice.max !== priceRange.max;

  const handleApply = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (draftCat) params.set("category", draftCat);
    else params.delete("category");
    // Галочки: сначала убираем старые, потом ставим из черновика.
    // Сменили категорию — характеристики другой категории не переносим.
    [...params.keys()]
      .filter((key) => key.startsWith(ATTR_PARAM_PREFIX) || key === BRAND_SLUG)
      .forEach((key) => params.delete(key));
    Object.entries(draftFilters).forEach(([slug, values]) => {
      if (!values?.length) return;
      if (draftCat !== cat && slug !== BRAND_SLUG) return;
      params.set(paramNameFor(slug), values.join(","));
    });
    if (draftPrice.min > PRICE_MIN_LIMIT)
      params.set("min_price", String(draftPrice.min));
    else params.delete("min_price");
    if (draftPrice.max < sliderMaxPrice)
      params.set("max_price", String(draftPrice.max));
    else params.delete("max_price");
    // Фильтры поменялись — начинаем с первой страницы
    params.delete("page");
    router.push(toUrl(params), { scroll: false });
    onClose();
  };

  const handleDraftReset = () => {
    setDraftCat(null);
    setDraftFilters({});
    setDraftPrice({ min: PRICE_MIN_LIMIT, max: sliderMaxPrice });
  };

  const hasDraftActive =
    draftCat ||
    countSelected(draftFilters) > 0 ||
    draftPrice.min > PRICE_MIN_LIMIT ||
    draftPrice.max < sliderMaxPrice;

  const onTouchStart = (e) => {
    dragStartY.current = e.touches[0].clientY;
  };
  const onTouchMove = (e) => {
    const delta = Math.max(0, e.touches[0].clientY - dragStartY.current);
    setDragOffset(delta);
  };
  const onTouchEnd = () => {
    if (dragOffset > 120) onClose();
    setDragOffset(0);
  };

  useEffect(() => {
    document.body.style.overflow = isOpen ? "hidden" : "";
    // Метка на <body>: пока фильтры открыты, плавающие кнопки
    // (калькулятор, WhatsApp) можно спрятать через CSS
    if (isOpen) document.body.setAttribute("data-filters-open", "true");
    else document.body.removeAttribute("data-filters-open");
    return () => {
      document.body.style.overflow = "";
      document.body.removeAttribute("data-filters-open");
    };
  }, [isOpen]);

  const sections = [
    SHOW_ROOT_CATEGORIES_FILTER && { key: "cat", label: tr.category },
    SHOW_SUBCATEGORIES_FILTER &&
      subcategories.length > 0 && { key: "sub", label: tr.subcategories },
    { key: "brand", label: tr.brand },
    attributeGroups.length > 0 && {
      key: "attrs",
      label: tr.characteristics,
    },
    { key: "price", label: tr.price },
  ].filter(Boolean);

  return (
    <>
      <div
        onClick={onClose}
        style={{
          position: "fixed",
          inset: 0,
          background: "rgba(0,0,0,0.45)",
          // Выше плавающих кнопок (калькулятор, WhatsApp)
          zIndex: 100000,
          opacity: isOpen ? 1 : 0,
          pointerEvents: isOpen ? "auto" : "none",
          transition: "opacity 0.28s ease",
          backdropFilter: isOpen ? "blur(2px)" : "none",
        }}
      />

      <div
        ref={sheetRef}
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 100001,
          background: "var(--mfs-bg, #fff)",
          borderRadius: "20px 20px 0 0",
          maxHeight: "92dvh",
          display: "flex",
          flexDirection: "column",
          transform: isOpen
            ? `translateY(${dragOffset}px)`
            : "translateY(100%)",
          transition:
            dragOffset > 0
              ? "none"
              : "transform 0.32s cubic-bezier(0.32, 0.72, 0, 1)",
          boxShadow: "0 -8px 40px rgba(0,0,0,0.18)",
          willChange: "transform",
        }}
      >
        <div
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
          style={{
            padding: "12px 0 4px",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            cursor: "grab",
            flexShrink: 0,
          }}
        >
          <div
            style={{
              width: 36,
              height: 4,
              borderRadius: 2,
              background: "var(--mfs-handle, #D1D5DB)",
              marginBottom: 8,
            }}
          />
          <div
            style={{
              width: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "4px 16px 8px",
            }}
          >
            <span className="text-[#111]" style={{ fontWeight: 700, fontSize: 18 }}>
              {tr.filterTitle}
            </span>
            <button
              onClick={onClose}
              aria-label={tr.closeFilters}
              style={{
                width: 32,
                height: 32,
                borderRadius: "50%",
                border: "none",
                background: "var(--mfs-soft, #F3F4F6)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={16} color="currentColor" style={{ color: "var(--mfs-text2, #374151)" }} />
            </button>
          </div>
        </div>

        <div
          style={{
            borderBottom: "1px solid var(--mfs-line, #F3F4F6)",
            flexShrink: 0,
            overflowX: "auto",
            scrollbarWidth: "none",
          }}
        >
          <div
            style={{
              display: "flex",
              padding: "0 16px",
              minWidth: "max-content",
            }}
          >
            {sections.map((s) => (
              <button
                key={s.key}
                onClick={() =>
                  setActiveSection(activeSection === s.key ? null : s.key)
                }
                style={{
                  padding: "10px 16px",
                  border: "none",
                  borderBottom:
                    activeSection === s.key
                      ? "2px solid #2563EB"
                      : "2px solid transparent",
                  background: "none",
                  fontSize: 14,
                  fontWeight: activeSection === s.key ? 600 : 400,
                  color: activeSection === s.key ? "#2563EB" : "var(--mfs-muted, #6B7280)",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  transition: "all 0.15s",
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {(activeSection === "sub" || activeSection === null) &&
            SHOW_SUBCATEGORIES_FILTER &&
            subcategories.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                {activeSection === null && (
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--mfs-faint, #9CA3AF)",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      marginBottom: 10,
                    }}
                  >
                    {tr.subcategories}
                  </div>
                )}
                <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                  {subcategories.map((sub) => {
                    const selected = draftCat === sub.name;
                    return (
                      <button
                        key={sub.id}
                        onClick={() => setDraftCat(selected ? null : sub.name)}
                        style={{
                          padding: "8px 14px",
                          borderRadius: 20,
                          border: selected
                            ? "2px solid #2563EB"
                            : "1.5px solid var(--mfs-line2, #E5E7EB)",
                          background: selected ? "var(--mfs-sel, #EFF6FF)" : "var(--mfs-field, #F9FAFB)",
                          color: selected ? "#2563EB" : "var(--mfs-text2, #374151)",
                          fontSize: 14,
                          fontWeight: selected ? 600 : 400,
                          cursor: "pointer",
                          transition: "all 0.15s",
                          display: "flex",
                          alignItems: "center",
                          gap: 6,
                        }}
                      >
                        {selected && <Check size={13} />}
                        {sub.name}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

          {(activeSection === "cat" || activeSection === null) &&
            SHOW_ROOT_CATEGORIES_FILTER && (
              <div style={{ marginBottom: 24 }}>
                {activeSection === null && (
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--mfs-faint, #9CA3AF)",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      marginBottom: 10,
                    }}
                  >
                    {tr.category}
                  </div>
                )}
                <div style={{ position: "relative", marginBottom: 10 }}>
                  <input
                    type="text"
                    placeholder={tr.categorySearch}
                    value={categorySearch}
                    onChange={(e) => setCategorySearch(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 36px 10px 14px",
                      border: "1.5px solid var(--mfs-line2, #E5E7EB)",
                      borderRadius: 10,
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      background: "var(--mfs-field, #F9FAFB)",
                    }}
                  />
                  <Search
                    size={16}
                    style={{
                      position: "absolute",
                      right: 12,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--mfs-faint, #9CA3AF)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 2,
                    maxHeight: 220,
                    overflowY: "auto",
                  }}
                >
                  {filteredCategories.length > 0 ? (
                    filteredCategories.map((category) => {
                      const selected = draftCat === category.name;
                      return (
                        <label
                          key={category.id}
                          onClick={() =>
                            setDraftCat(selected ? null : category.name)
                          }
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "12px 14px",
                            borderRadius: 10,
                            cursor: "pointer",
                            background: selected ? "var(--mfs-sel, #EFF6FF)" : "transparent",
                            transition: "background 0.12s",
                          }}
                        >
                          <span
                            style={{
                              fontSize: 15,
                              color: selected ? "#2563EB" : "var(--mfs-text, #111)",
                              fontWeight: selected ? 600 : 400,
                            }}
                          >
                            {category.name}
                          </span>
                          <div
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: 11,
                              border: selected ? "none" : "1.5px solid var(--mfs-line2, #D1D5DB)",
                              background: selected ? "#2563EB" : "transparent",
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "center",
                              flexShrink: 0,
                            }}
                          >
                            {selected && <Check size={13} color="#fff" />}
                          </div>
                        </label>
                      );
                    })
                  ) : (
                    <div
                      style={{
                        padding: "16px 0",
                        color: "var(--mfs-faint, #9CA3AF)",
                        fontSize: 14,
                        textAlign: "center",
                      }}
                    >
                      {tr.notMatched}
                    </div>
                  )}
                </div>
              </div>
            )}

          {(activeSection === "brand" || activeSection === null) &&
            (brandSource.length > 0 || brandSearch) && (
              <div style={{ marginBottom: 24 }}>
                {activeSection === null && (
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "var(--mfs-faint, #9CA3AF)",
                      textTransform: "uppercase",
                      letterSpacing: "0.06em",
                      marginBottom: 10,
                    }}
                  >
                    {tr.brand}
                  </div>
                )}
                <div style={{ position: "relative", marginBottom: 10 }}>
                  <input
                    type="text"
                    placeholder={tr.brandSearch}
                    value={brandSearch}
                    onChange={(e) => setBrandSearch(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "10px 36px 10px 14px",
                      border: "1.5px solid var(--mfs-line2, #E5E7EB)",
                      borderRadius: 10,
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      background: "var(--mfs-field, #F9FAFB)",
                    }}
                  />
                  <Search
                    size={16}
                    style={{
                      position: "absolute",
                      right: 12,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "var(--mfs-faint, #9CA3AF)",
                      pointerEvents: "none",
                    }}
                  />
                </div>
                <div style={{ maxHeight: 260, overflowY: "auto" }}>
                  <CheckboxList
                    options={brandOptions.filter((o) =>
                      o.label.toLowerCase().includes(brandSearch.toLowerCase()),
                    )}
                    selected={draftFilters[BRAND_SLUG] || []}
                    onToggle={(value) => toggleDraft(BRAND_SLUG, value)}
                    maxVisible={50}
                    texts={tr}
                  />
                </div>
              </div>
            )}

          {(activeSection === "attrs" || activeSection === null) &&
            attributeGroups.map((group) => (
              <div key={group.slug} style={{ marginBottom: 20 }}>
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--mfs-faint, #9CA3AF)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: 8,
                  }}
                >
                  {group.title}
                </div>
                <CheckboxList
                  options={group.options}
                  selected={draftFilters[group.slug] || []}
                  onToggle={(value) => toggleDraft(group.slug, value)}
                  maxVisible={8}
                  texts={tr}
                />
              </div>
            ))}

          {(activeSection === "price" || activeSection === null) && (
            <div style={{ marginBottom: 24 }}>
              {activeSection === null && (
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "var(--mfs-faint, #9CA3AF)",
                    textTransform: "uppercase",
                    letterSpacing: "0.06em",
                    marginBottom: 10,
                  }}
                >
                  {tr.price}
                </div>
              )}
              <div className={styles.priceRangeValues}>
                <span>
                  {tr.from}: {draftPrice.min.toLocaleString()} с
                </span>
                <span>
                  {tr.to}: {draftPrice.max.toLocaleString()} с
                </span>
              </div>
              <div className={styles.priceSlider}>
                <div className={styles.priceSliderTrack} />
                <div
                  className={styles.priceSliderRange}
                  style={{
                    left: `${draftProgressLeft}%`,
                    width: `${draftProgressRight - draftProgressLeft}%`,
                  }}
                />
                <input
                  type="range"
                  min={PRICE_MIN_LIMIT}
                  max={sliderMaxPrice}
                  step={PRICE_STEP}
                  value={draftPrice.min}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setDraftPrice((prev) => ({
                      ...prev,
                      min: Math.min(v, prev.max - PRICE_STEP),
                    }));
                  }}
                  className={`${styles.priceThumb} ${styles.priceThumbMin}`}
                  aria-label={tr.from}
                />
                <input
                  type="range"
                  min={PRICE_MIN_LIMIT}
                  max={sliderMaxPrice}
                  step={PRICE_STEP}
                  value={draftPrice.max}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    setDraftPrice((prev) => ({
                      ...prev,
                      max: Math.max(v, prev.min + PRICE_STEP),
                    }));
                  }}
                  className={`${styles.priceThumb} ${styles.priceThumbMax}`}
                  aria-label={tr.to}
                />
              </div>
            </div>
          )}
        </div>

        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid var(--mfs-line, #F3F4F6)",
            display: "flex",
            gap: 10,
            flexShrink: 0,
            background: "var(--mfs-bg, #fff)",
          }}
        >
          {hasDraftActive && (
            <button
              onClick={handleDraftReset}
              style={{
                flex: 1,
                padding: "14px",
                borderRadius: 12,
                border: "1.5px solid var(--mfs-line2, #E5E7EB)",
                background: "var(--mfs-bg, #fff)",
                color: "var(--mfs-text2, #374151)",
                fontSize: 15,
                fontWeight: 600,
                cursor: "pointer",
              }}
            >
              {tr.reset}
            </button>
          )}
          <button
            onClick={handleApply}
            style={{
              flex: 2,
              padding: "14px",
              borderRadius: 12,
              border: "none",
              background: hasDraftChanges ? "#2563EB" : "var(--mfs-disabled, #93C5FD)",
              color: "#fff",
              fontSize: 15,
              fontWeight: 600,
              cursor: "pointer",
              transition: "background 0.2s",
            }}
          >
            {tr.apply}
          </button>
        </div>
      </div>
    </>
  );
}

// Номера страниц — настоящие ссылки: по ним поисковики доходят до всех товаров.
// Обычный клик обрабатывает onSelect.
function CatalogPagination({ currentPage, totalPages, tr, getHref, onSelect }) {
  if (totalPages <= 1) return null;

  const pageLink = (page, className, content, label) => (
    <Link
      key={label || page}
      href={getHref(page)}
      prefetch={false}
      className={`${styles.pageBtn} ${className}`}
      aria-label={label}
      aria-current={page === currentPage ? "page" : undefined}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)
          return;
        event.preventDefault();
        onSelect(page);
      }}
    >
      {content}
    </Link>
  );
  // Стрелка на краю списка никуда не ведёт — остаётся неактивной кнопкой
  const arrow = (page, label, icon) =>
    page < 1 || page > totalPages ? (
      <button
        type="button"
        className={`${styles.pageBtn} ${styles.pageNavBtn}`}
        disabled
        aria-label={label}
      >
        {icon}
      </button>
    ) : (
      pageLink(page, styles.pageNavBtn, icon, label)
    );

  return (
    <div className={styles.pagination}>
      {arrow(currentPage - 1, tr.prev, <ChevronLeft size={16} />)}
      {getPaginationItems(currentPage, totalPages).map((item, index) =>
        item === "ellipsis" ? (
          <span key={`dots-${index}`} className={styles.dots}>
            ...
          </span>
        ) : (
          pageLink(item, currentPage === item ? styles.pageBtnActive : "", item)
        ),
      )}
      {arrow(currentPage + 1, tr.next, <ChevronRight size={16} />)}
    </div>
  );
}

// Каталог из данных сервера: виден сразу (и поисковикам), пока браузер грузит
// полный список товаров с фильтрами. preview — { title, crumbs, tiles, products, page, totalPages }
function CatalogPreview({ preview, tr, onSelect, getPageHref, onPageSelect }) {
  return (
    <div className={`${styles.catalogPage} container`}>
      <nav className={styles.breadcrumbs}>
        {[
          { label: tr.home, href: "/" },
          {
            label: tr.catalog,
            href: preview.crumbs.length > 0 ? "/catalog" : null,
          },
          ...preview.crumbs.map((c, i) => ({
            label: c.name,
            href:
              i < preview.crumbs.length - 1
                ? categoryHref(c)
                : null,
          })),
        ].map((crumb, i) => (
          <span key={i} className={styles.breadcrumbItem}>
            {i > 0 && (
              <ChevronRight size={14} className={styles.breadcrumbSep} />
            )}
            {crumb.href ? (
              <Link href={crumb.href} className={styles.breadcrumbLink}>
                {crumb.label}
              </Link>
            ) : (
              <span className={styles.breadcrumbCurrent}>{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>

      <div className={`${styles.mobileFilterBar} ${styles.previewFilterBar}`} />

      <div className={styles.layout}>
        <aside className={`${styles.sidebar} ${styles.desktopOnly}`}>
          <div className={styles.filterTitle}>{tr.filterTitle}</div>
        </aside>

        <main className={styles.main}>
          <h1 className={styles.pageTitle}>{preview.title || tr.catalog}</h1>
          <CategoryTiles
            items={preview.tiles}
            getImage={(category) => category.image}
            onSelect={onSelect}
            texts={tr}
          />
          <div className={`${styles.toolbar} ${styles.previewToolbar}`} />
          <div className={`${styles.grid} ${styles.grid}`}>
            {preview.products.map((p) => (
              <Card key={p.id} product={p} />
            ))}
          </div>
          <CatalogPagination
            currentPage={preview.page}
            totalPages={preview.totalPages}
            tr={tr}
            getHref={getPageHref}
            onSelect={onPageSelect}
          />
        </main>
      </div>
    </div>
  );
}

export default function CatalogPage({
  seoH1 = "",
  preview = null,
  category = null,
}) {
  const PRICE_MIN_LIMIT = 0;
  const DEFAULT_PRICE_MAX_LIMIT = 200000;
  const PRICE_STEP = 1000;

  const [viewMode, setViewMode] = useState("grid");
  // Последний выбор пользователя из браузера (сортировка, кол-во, вид).
  // Читаем после монтирования, чтобы серверный и клиентский HTML совпадали.
  const [storedPrefs, setStoredPrefs] = useState({});
  const [categorySearch, setCategorySearch] = useState("");
  const [brandSearch, setBrandSearch] = useState("");
  const [priceRange, setPriceRange] = useState({
    min: PRICE_MIN_LIMIT,
    max: DEFAULT_PRICE_MAX_LIMIT,
  });
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const isUserPriceChange = useRef(false);

  const urlParams = useSearchParams();
  const { slug } = useParams();
  const router = useRouter();
  const { i18n } = useTranslation();
  const localeKey = (i18n.resolvedLanguage || i18n.language || "ru").split(
    "-",
  )[0];
  const tr = CATALOG_TEXTS[localeKey] || CATALOG_TEXTS.ru;

  const {
    brands: allBrands,
    categories,
    isInitialLoading: isCategoriesLoading,
  } = useProducts({ withProducts: false });

  // Категория стоит в пути (/catalog/<slug>/). Добавляем её к параметрам под
  // именем category — дальше всё работает одинаково с фильтрами и сортировкой.
  const pathCategory = slug
    ? (category?.name ??
      findCategory(categories, (c) => c.slug === slug[0])?.name)
    : undefined;
  const searchParams = useMemo(() => {
    const params = new URLSearchParams(urlParams.toString());
    if (pathCategory) params.set("category", pathCategory);
    return params;
  }, [urlParams, pathCategory]);
  const toUrl = useCallback(
    (params) => catalogUrl(params, category ? [category, ...categories] : categories),
    [category, categories],
  );

  const cat = searchParams.get("category");
  const bnd = searchParams.get("brand");
  const query = searchParams.get("query")?.trim() || "";
  const minParam = searchParams.get("min_price");
  const maxParam = searchParams.get("max_price");
  const sortParam = searchParams.get("sort");
  const pageSizeParam = searchParams.get("page_size");
  const pageParam = searchParams.get("page");

  useEffect(() => {
    const prefs = loadCatalogPrefs();
    setStoredPrefs(prefs);
    if (VIEW_MODES.includes(prefs.view)) setViewMode(prefs.view);
  }, []);

  // Приоритет: адрес страницы → последний выбор → по умолчанию.
  // В поиске по умолчанию — «по релевантности».
  const isSearch = Boolean(query);
  const sort = isValidSort(sortParam, isSearch)
    ? sortParam
    : isSearch
      ? RELEVANCE_SORT
      : isValidSort(storedPrefs.sort)
        ? storedPrefs.sort
        : DEFAULT_SORT;
  const pageSize =
    parsePageSize(pageSizeParam) ??
    parsePageSize(storedPrefs.pageSize) ??
    DEFAULT_PAGE_SIZE;

  const categoriesById = useMemo(
    () => buildCategoryNameMap(categories),
    [categories],
  );
  const brandsById = useMemo(() => buildBrandNameMap(allBrands), [allBrands]);

  // Все товары загружаются один раз (тот же список, что у поиска в шапке)
  // и кэшируются. Категория, бренд, сортировка, цена и страницы считаются
  // в браузере. ВАЖНО: сам список фильтры НЕ учитывает — фильтруем ниже.
  const {
    data: poolProducts = [],
    isLoading: isPoolLoading,
    isError: isPoolError,
  } = useSearchProductsPool();

  // Выбранная категория: путь от корня и сам узел дерева
  const categoryTrail = useMemo(
    () => (cat ? findCategoryPath(categories, cat) : null),
    [cat, categories],
  );
  const activeNode = categoryTrail
    ? categoryTrail[categoryTrail.length - 1]
    : null;
  // Категория в адресе есть, категории загрузились, а такой нет
  const categoryNotFound =
    Boolean(cat) && (categories?.length || 0) > 0 && !activeNode;

  // id выбранной категории и ВСЕХ её подкатегорий любой глубины
  const categoryIds = useMemo(() => {
    if (!activeNode) return null;
    const ids = new Set();
    const walk = (node) => {
      ids.add(String(node.id));
      (node.subcategories || []).forEach(walk);
    };
    walk(activeNode);
    return ids;
  }, [activeNode]);

  const getId = (value) =>
    value && typeof value === "object" ? value.id : value;

  // Фильтры по характеристикам
  // Выбранные галочки из адреса: { brand: ["1","5"], resolution: ["4mp"] }
  const selected = useMemo(
    () => parseSelectedFilters(searchParams),
    [searchParams],
  );

  // Характеристики каждого товара считаем один раз (с бэка или из названия)
  // Кэш сбрасывается при смене списка товаров
  const attrsOf = useMemo(() => {
    const cache = new Map();
    return (product) => {
      let attrs = cache.get(product);
      if (!attrs) {
        attrs = getProductAttributes(product);
        cache.set(product, attrs);
      }
      return attrs;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [poolProducts]);

  // Список фильтров категории с бэка. Пока эндпоинта нет — null,
  // и используются встроенные описания (catalogFilterLogic.js)
  const { data: categoryFilters } = useQuery({
    queryKey: ["category-filters", activeNode?.id],
    queryFn: () => productApi.getCategoryFilters(activeNode.id),
    enabled: Boolean(activeNode?.id),
    retry: false,
    staleTime: 10 * 60 * 1000,
  });
  const backendFilterDefs = categoryFilters?.attributes ?? null;

  // Проверка данных бэка: товар не в своей категории (NVR в «DVR»,
  // купольная в «Поворотных») переносим, серию ECO Dahua добираем
  const categoryFix = useMemo(
    () => buildCategoryFix(categories, brandsById),
    [categories, brandsById],
  );

  // Товары выбранной категории по дереву (ещё без фильтра бренда)
  const ownCategoryProducts = useMemo(() => {
    if (categoryNotFound) return [];
    if (!categoryIds) return poolProducts;
    const group = categoryFix.shapeGroup(activeNode.id);
    return poolProducts.filter((p) => {
      const effective = String(categoryFix.categoryOf(p));
      return (
        categoryIds.has(effective) ||
        categoryFix.extraCategories(p).some((id) => categoryIds.has(id)) ||
        (group !== null && categoryFix.inShapeGroup(p, group, effective))
      );
    });
  }, [poolProducts, categoryIds, categoryNotFound, categoryFix, activeNode]);

  // Общие категории («Цилиндрические IP-камеры») бэк собирает из брендовых
  // подкатегорий, и по дереву их товары не найти. Если счётчик бэка больше
  // найденного, берём состав категории у бэка. Остальные категории — без запроса.
  const needsBackendMembers =
    Boolean(activeNode) &&
    !isPoolLoading &&
    typeof activeNode.product_count === "number" &&
    activeNode.product_count > ownCategoryProducts.length;
  const { data: backendMemberIds, isLoading: isMembersLoading } = useQuery({
    queryKey: ["category-product-ids", activeNode?.name],
    queryFn: ({ signal }) =>
      productApi.getCategoryProductIds(activeNode.name, { signal }),
    enabled: needsBackendMembers,
    retry: 1,
    staleTime: 30 * 60 * 1000,
  });

  const categoryProducts = useMemo(() => {
    if (!needsBackendMembers || !backendMemberIds?.length) {
      return ownCategoryProducts;
    }
    const members = new Set(backendMemberIds);
    const own = new Set(ownCategoryProducts);
    return poolProducts.filter(
      (p) =>
        own.has(p) ||
        (members.has(String(p.id)) &&
          categoryFix.conflicts(p, activeNode.id).length === 0),
    );
  }, [
    needsBackendMembers,
    backendMemberIds,
    ownCategoryProducts,
    poolProducts,
    categoryFix,
    activeNode,
  ]);

  // + фильтры: бренды и характеристики (галочки)
  const filteredPool = useMemo(
    () =>
      countSelected(selected) === 0
        ? categoryProducts
        : categoryProducts.filter((p) => matchesFilters(attrsOf(p), selected)),
    [categoryProducts, selected, attrsOf],
  );

  // В пуле фото приходит в поле `image`, а карточки ждут `existing_images`
  const normalizedProducts = useMemo(
    () =>
      filteredPool.map((p) =>
        p.existing_images?.length || !p.image
          ? p
          : { ...p, existing_images: [{ image: p.image }] },
      ),
    [filteredPool],
  );

  // Товары категории/бренда (и поиска, если он есть) — ещё без фильтра цены
  const baseProducts = useMemo(
    () =>
      query
        ? searchProducts(normalizedProducts, query, {
            categoriesById,
            brandsById,
          })
        : normalizedProducts,
    [normalizedProducts, query, categoriesById, brandsById],
  );

  const sortedProducts = useMemo(
    () =>
      sortProducts(
        filterByPrice(baseProducts, minParam, maxParam),
        sort,
        localeKey,
      ),
    [baseProducts, minParam, maxParam, sort, localeKey],
  );

  const totalCount = sortedProducts.length;
  const totalPages = getTotalPages(totalCount, pageSize);
  const currentPage = clampPage(pageParam ?? 1, totalPages);
  const pageProducts = useMemo(
    () => paginate(sortedProducts, currentPage, pageSize),
    [sortedProducts, currentPage, pageSize],
  );

  // В адресе страница, которой нет (например ?page=9 при 3 страницах) —
  // тихо исправляем адрес на существующую
  useEffect(() => {
    if (isPoolLoading || isMembersLoading || pageParam === null) return;
    const wanted = currentPage > 1 ? String(currentPage) : null;
    if (pageParam === wanted) return;
    const params = new URLSearchParams(searchParams.toString());
    if (wanted) params.set("page", wanted);
    else params.delete("page");
    router.replace(toUrl(params), { scroll: false });
  }, [
    isPoolLoading,
    isMembersLoading,
    pageParam,
    currentPage,
    searchParams,
    router,
    toUrl,
  ]);

  // Бренды выбранной категории — по ВСЕМ её товарам (раньше бралась
  // только первая страница с сервера, и часть брендов терялась)
  const categoryBrands = useMemo(() => {
    if (!cat) return allBrands || [];
    const brandIds = new Set(
      categoryProducts.map((p) => String(getId(p.brand))),
    );
    return (allBrands || []).filter((b) => brandIds.has(String(b.id)));
  }, [cat, categoryProducts, allBrands]);

  // Товары для подсчёта количества у галочек (с учётом цены)
  const facetProducts = useMemo(
    () => filterByPrice(categoryProducts, minParam, maxParam),
    [categoryProducts, minParam, maxParam],
  );

  const brandOptions = useMemo(() => {
    const counts = countValues(facetProducts, attrsOf, selected, BRAND_SLUG);
    return (cat ? categoryBrands : allBrands || []).map((b) => ({
      value: String(b.id),
      label: b.name,
      count: counts.get(String(b.id)) || 0,
    }));
  }, [cat, categoryBrands, allBrands, facetProducts, attrsOf, selected]);

  // Характеристики — только внутри категории (как на Дельте)
  const attributeGroups = useMemo(() => {
    if (!activeNode) return [];
    return buildAttributeGroups(
      categoryProducts,
      attrsOf,
      backendFilterDefs,
      localeKey,
    ).map((group) => {
      const counts = countValues(facetProducts, attrsOf, selected, group.slug);
      return {
        ...group,
        options: group.values.map((v) => ({
          ...v,
          count: counts.get(v.value) || 0,
        })),
      };
    });
  }, [
    activeNode,
    categoryProducts,
    facetProducts,
    attrsOf,
    backendFilterDefs,
    localeKey,
    selected,
  ]);

  // Плитки (как на Дельте)
  // Скрываем пустые категории (product_count отдаёт бэк). Если поля нет — показываем.
  const isNotEmpty = (category) =>
    typeof category?.product_count !== "number" || category.product_count > 0;

  // Плитки — только если у текущей категории есть подкатегории.
  // Без категории — корневые разделы каталога. При поиске плиток нет.
  const tileItems = useMemo(() => {
    if (query) return [];
    const source = activeNode
      ? activeNode.subcategories || []
      : (categories || []).filter((c) => c.parent === null);
    return source.filter(isNotEmpty);
  }, [query, activeNode, categories]);

  // Первое фото товара для каждой категории (сначала товары в наличии)
  const imageByCategoryId = useMemo(() => {
    const map = new Map();
    poolProducts.forEach((p) => {
      const image = p.image || p.existing_images?.[0]?.image;
      if (!image) return;
      const id = String(categoryFix.categoryOf(p));
      const prev = map.get(id);
      if (!prev || (!prev.available && p.is_available !== false)) {
        map.set(id, { image, available: p.is_available !== false });
      }
    });
    return map;
  }, [poolProducts, categoryFix]);

  // Фото по слову из названия категории (для общих категорий без своих товаров)
  const imageByNameStem = (category) => {
    const stem = getNameStem(label(category));
    if (!stem) return null;
    let fallback = null;
    for (const p of categoryProducts) {
      const image = p.image || p.existing_images?.[0]?.image;
      if (!image) continue;
      if (
        !String(p.name || "")
          .toLowerCase()
          .replace(/ё/g, "е")
          .includes(stem)
      )
        continue;
      if (p.is_available !== false) return image; // сначала товары в наличии
      if (!fallback) fallback = image;
    }
    return fallback;
  };

  // Картинка плитки: своя картинка категории (появится с бэка, этап 2),
  // иначе фото товара из неё самой или из её подкатегорий
  const getLocalTileImage = (category) => {
    if (category?.image) return category.image;
    const stack = [category];
    while (stack.length) {
      const node = stack.shift();
      const found = imageByCategoryId.get(String(node.id));
      if (found) return found.image;
      stack.push(...(node.subcategories || []));
    }
    // Общие категории («Цилиндрические IP-камеры») своих товаров не имеют —
    // бэк собирает их из брендовых подкатегорий. Берём фото товара текущего
    // раздела, в названии которого есть то же слово («цилиндрическая»)
    return imageByNameStem(category);
  };

  // Как на Дельте: подкатегории-бренды («IP Dahua», «HiLook», «TurboHD Hikvision»)
  // показываем логотипами, остальные — картинками. Клик по логотипу открывает
  // подкатегорию бренда. На верхнем уровне («Видеонаблюдение») логотипов нет —
  // там подкатегории не бренды. Внутри бренда («IP Dahua») дети с тем же
  // брендом («Купольная … Dahua») остаются картинками.
  const { brandSubcats, pictureSubcats } = useMemo(() => {
    const plain = { brandSubcats: [], pictureSubcats: tileItems };
    if (!activeNode) return plain;
    const parentKey = getCategoryBrandKey(activeNode.name);
    const withKeys = tileItems.map((category) => {
      const key = getCategoryBrandKey(category.name);
      return { category, key: key && key !== parentKey ? key : null };
    });
    const brands = [];
    const pictures = [];
    const usedKeys = new Set();
    withKeys.forEach(({ category, key }) => {
      const logo = getLogoByKey(key);
      if (key && logo && !usedKeys.has(key)) {
        usedKeys.add(key);
        brands.push({ id: category.id, name: label(category), logo, category, key });
      } else {
        pictures.push(category);
      }
    });
    // Один бренд среди картинок — не «выбор бренда», показываем картинкой
    if (brands.length < 2) return plain;
    return { brandSubcats: brands, pictureSubcats: pictures };
  }, [activeNode, tileItems]);

  // Последний вариант для плиток без фото: спрашиваем у бэка первый товар
  // этой категории (бэк знает состав общих категорий) и берём его фото.
  // Один запрос на плитку, ответ кэшируется на 30 минут.
  const tilesWithoutImage = useMemo(
    () => pictureSubcats.filter((c) => !getLocalTileImage(c)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [pictureSubcats, imageByCategoryId, categoryProducts],
  );
  const coverQueries = useQueries({
    queries: tilesWithoutImage.map((category) => ({
      queryKey: ["category-cover", category.name],
      queryFn: async () => {
        const data = await productApi.getByCategory(category.name);
        const list = Array.isArray(data) ? data : data?.results || [];
        const pick = (onlyAvailable) =>
          list.find(
            (p) =>
              p?.existing_images?.[0]?.image &&
              (!onlyAvailable || p.is_available !== false),
          );
        const product = pick(true) || pick(false);
        return product?.existing_images?.[0]?.image || null;
      },
      staleTime: 30 * 60 * 1000,
      retry: 1,
    })),
  });
  const remoteCovers = new Map(
    tilesWithoutImage.map((category, i) => [
      String(category.id),
      coverQueries[i]?.data || null,
    ]),
  );
  const getTileImage = (category) =>
    getLocalTileImage(category) ||
    remoteCovers.get(String(category.id)) ||
    null;

  // Внутри последней категории без брендовых подкатегорий
  // («Цилиндрические IP-камеры») логотипы строим из брендов её товаров.
  // На верхних уровнях («Видеонаблюдение») их нет — там выбирают подкатегорию.
  // Один логотип на бренд: «TP-Link», «TP-LINK», «TP-Link VIGI» с бэка
  // склеиваются в одну плитку, клик выбирает их все.
  // Если подкатегории-бренды есть, добавляем бренды товаров, у которых своей
  // подкатегории нет (Hivideo, EZVIZ в «IP видеокамерах») — клик ставит фильтр.
  const productBrandTiles = useMemo(() => {
    const isLeaf = !(activeNode?.subcategories || []).length;
    if (!activeNode || query) return [];
    if (!isLeaf && brandSubcats.length === 0) return [];
    const subcatKeys = new Set(brandSubcats.map((b) => b.key));
    const groups = new Map();
    categoryBrands.forEach((brand) => {
      const logo = getBrandLogo(brand);
      if (!logo) return;
      const key = getBrandLogoKey(brand.name) || String(brand.id);
      if (subcatKeys.has(key)) return;
      const group = groups.get(key);
      if (group) group.ids.push(String(brand.id));
      else
        groups.set(key, {
          id: key,
          name: brand.name,
          logo,
          ids: [String(brand.id)],
        });
    });
    return [...groups.values()];
  }, [activeNode, query, brandSubcats, categoryBrands]);

  const selectedBrands = selected[BRAND_SLUG] || [];
  // Подсвечиваем плитку, если выбраны ровно её бренды
  const activeBrandTile = productBrandTiles.find(
    (tile) =>
      tile.ids.length === selectedBrands.length &&
      tile.ids.every((id) => selectedBrands.includes(id)),
  );

  const pageTitle = query
    ? `${tr.searchResults}: «${query}»`
    : activeNode
      ? activeNode.displayName || activeNode.name
      : tr.catalog;

  // Поля «от — до» у цены: черновик, применяется по Enter или уходу из поля
  const [priceDraft, setPriceDraft] = useState({ min: "", max: "" });

  // Подкатегории в фильтре: дети выбранной категории,
  // а если детей нет — соседние категории (работает на любой глубине)
  const subcategories = useMemo(() => {
    if (!activeNode) return [];
    const list = activeNode.subcategories?.length
      ? activeNode.subcategories
      : categoryTrail[categoryTrail.length - 2]?.subcategories || [];
    // Активную оставляем всегда, даже если вдруг пустая
    return list.filter((c) => isNotEmpty(c) || c.id === activeNode.id);
  }, [activeNode, categoryTrail]);

  const breadcrumbs = useMemo(() => {
    const crumbs = [
      { label: tr.home, href: "/" },
      // если категория не выбрана, «Каталог» и есть текущая страница
      { label: tr.catalog, href: cat ? "/catalog" : null },
    ];

    const trail = categoryTrail;
    (trail || []).forEach((c, i) => {
      const isLast = i === trail.length - 1;
      crumbs.push({
        label: c.name,
        href: isLast ? null : categoryHref(c),
      });
    });

    return crumbs;
  }, [cat, categoryTrail, tr.home, tr.catalog]);

  const minPriceFilter = searchParams.get("min_price");
  const maxPriceFilter = searchParams.get("max_price");

  // Максимум ползунка — по всем товарам категории, а не по одной странице
  const sliderMaxPrice = useMemo(() => {
    const prices = baseProducts
      .map((product) => Number(product.price))
      .filter((price) => Number.isFinite(price) && price >= PRICE_MIN_LIMIT);
    if (prices.length === 0) return DEFAULT_PRICE_MAX_LIMIT;
    const maxPrice = Math.max(...prices);
    return Math.max(PRICE_STEP, Math.ceil(maxPrice / PRICE_STEP) * PRICE_STEP);
  }, [baseProducts]);

  useEffect(() => {
    const normalizedMin = clampPrice(
      sanitizePriceParam(minParam, PRICE_MIN_LIMIT),
      PRICE_MIN_LIMIT,
      sliderMaxPrice - PRICE_STEP,
    );
    const normalizedMax = clampPrice(
      sanitizePriceParam(maxParam, sliderMaxPrice),
      normalizedMin + PRICE_STEP,
      sliderMaxPrice,
    );
    setPriceRange({ min: normalizedMin, max: normalizedMax });
  }, [minParam, maxParam, sliderMaxPrice]);

  const filteredCategories = useMemo(
    () =>
      categories?.filter(
        (c) =>
          c.parent === null &&
          c.name.toLowerCase().includes(categorySearch.toLowerCase()),
      ) || [],
    [categories, categorySearch],
  );

  const brandSource = useMemo(
    () => (cat ? categoryBrands : allBrands || []),
    [cat, categoryBrands, allBrands],
  );

  // Любое изменение фильтров/сортировки возвращает на 1-ю страницу,
  // если только сама страница не меняется в этом же вызове
  const updateParams = (newParams, { replace = false } = {}) => {
    const params = new URLSearchParams(searchParams.toString());
    // Другая категория — свои характеристики, старые галочки убираем
    if ("category" in newParams) {
      [...params.keys()]
        .filter((key) => key.startsWith(ATTR_PARAM_PREFIX))
        .forEach((key) => params.delete(key));
    }
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) params.set(key, String(value));
      else params.delete(key);
    });
    if (!("page" in newParams)) params.delete("page");
    const url = toUrl(params);
    if (replace) router.replace(url, { scroll: false });
    else router.push(url, { scroll: false });
  };

  const toggleFilter = (slug, value) => {
    const list = selected[slug] || [];
    const next = list.includes(value)
      ? list.filter((v) => v !== value)
      : [...list, value];
    updateParams({ [paramNameFor(slug)]: next.join(",") || null });
  };

  const clearFilter = (slug) => updateParams({ [paramNameFor(slug)]: null });

  const handleSortChange = (value) => {
    // «По релевантности» — только для текущего поиска, не запоминаем
    if (value !== RELEVANCE_SORT) {
      saveCatalogPrefs({ sort: value });
      setStoredPrefs((prev) => ({ ...prev, sort: value }));
    }
    updateParams({ sort: value });
  };

  const handlePageSizeChange = (value) => {
    saveCatalogPrefs({ pageSize: value });
    setStoredPrefs((prev) => ({ ...prev, pageSize: value }));
    updateParams({ page_size: value });
  };

  const handleViewChange = (mode) => {
    setViewMode(mode);
    saveCatalogPrefs({ view: mode });
  };

  const sortOptions = (
    isSearch ? [RELEVANCE_SORT, ...SORT_KEYS] : SORT_KEYS
  ).map((key) => ({ value: key, label: tr[`sort_${key}`] }));
  const pageSizeOptions = PAGE_SIZE_OPTIONS.map((size) => ({
    value: size,
    label: `${size} ${tr.perPage}`,
  }));

  const handleReset = () => {
    setCategorySearch("");
    setBrandSearch("");
    setPriceRange({ min: PRICE_MIN_LIMIT, max: sliderMaxPrice });
    // Сортировка и кол-во на странице остаются (берутся из сохранённого выбора)
    router.push("/catalog");
  };

  const handleMinPriceChange = (event) => {
    isUserPriceChange.current = true;
    const nextMin = Number(event.target.value);
    setPriceRange((prev) => ({
      ...prev,
      min: clampPrice(nextMin, PRICE_MIN_LIMIT, prev.max - PRICE_STEP),
    }));
  };

  const handleMaxPriceChange = (event) => {
    isUserPriceChange.current = true;
    const nextMax = Number(event.target.value);
    setPriceRange((prev) => ({
      ...prev,
      max: clampPrice(nextMax, prev.min + PRICE_STEP, sliderMaxPrice),
    }));
  };

  useEffect(() => {
    if (!isUserPriceChange.current) return;
    isUserPriceChange.current = false;

    const nextMinParam =
      priceRange.min > PRICE_MIN_LIMIT ? String(priceRange.min) : null;
    const nextMaxParam =
      priceRange.max < sliderMaxPrice ? String(priceRange.max) : null;
    const isSameAsUrl =
      (nextMinParam ?? null) === (minParam ?? null) &&
      (nextMaxParam ?? null) === (maxParam ?? null);
    if (isSameAsUrl) return;
    const timeoutId = setTimeout(() => {
      const params = new URLSearchParams(searchParams.toString());
      if (nextMinParam) params.set("min_price", nextMinParam);
      else params.delete("min_price");
      if (nextMaxParam) params.set("max_price", nextMaxParam);
      else params.delete("max_price");
      params.delete("page");
      router.replace(toUrl(params), { scroll: false });
    }, 600);
    return () => clearTimeout(timeoutId);
  }, [
    priceRange.min,
    priceRange.max,
    sliderMaxPrice,
    minParam,
    maxParam,
    searchParams,
    router,
    toUrl,
  ]);

  useEffect(() => {
    setPriceDraft({ min: String(priceRange.min), max: String(priceRange.max) });
  }, [priceRange.min, priceRange.max]);

  const commitPriceDraft = () => {
    const rawMin = Number(priceDraft.min);
    const rawMax = Number(priceDraft.max);
    const min = clampPrice(
      Number.isFinite(rawMin) && priceDraft.min !== ""
        ? rawMin
        : PRICE_MIN_LIMIT,
      PRICE_MIN_LIMIT,
      sliderMaxPrice,
    );
    const max = clampPrice(
      Number.isFinite(rawMax) && priceDraft.max !== ""
        ? rawMax
        : sliderMaxPrice,
      min,
      sliderMaxPrice,
    );
    if (min === priceRange.min && max === priceRange.max) {
      setPriceDraft({ min: String(min), max: String(max) });
      return;
    }
    isUserPriceChange.current = true; // дальше — как при движении ползунка
    setPriceRange({ min, max });
  };

  const handlePriceDraftKey = (event) => {
    if (event.key === "Enter") event.currentTarget.blur();
  };

  const handleTileSelect = (category) => {
    updateParams({ category: category.name, brand: null });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBrandTileSelect = (brand) => handleTileSelect(brand.category);

  const openPage = (page) => {
    updateParams({ page: page > 1 ? page : null });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    openPage(page);
  };
  const getPageHref = (page) => {
    const params = new URLSearchParams(searchParams.toString());
    if (page > 1) params.set("page", String(page));
    else params.delete("page");
    return toUrl(params);
  };

  const selectedCount = countSelected(selected);

  const hasActiveFilters =
    cat ||
    selectedCount > 0 ||
    query ||
    searchParams.get("min_price") ||
    searchParams.get("max_price");

  const activeFilterCount =
    [
      cat,
      searchParams.get("min_price") || searchParams.get("max_price"),
      query,
    ].filter(Boolean).length + selectedCount;

  const priceProgressLeft =
    ((priceRange.min - PRICE_MIN_LIMIT) /
      Math.max(1, sliderMaxPrice - PRICE_MIN_LIMIT)) *
    100;
  const priceProgressRight =
    ((priceRange.max - PRICE_MIN_LIMIT) /
      Math.max(1, sliderMaxPrice - PRICE_MIN_LIMIT)) *
    100;

  const sharedFilterProps = {
    tr,
    subcategories,
    categories,
    filteredCategories,
    cat,
    bnd,
    categorySearch,
    setCategorySearch,
    brandSource,
    brandOptions,
    attributeGroups,
    selected,
    brandSearch,
    setBrandSearch,
    priceRange,
    sliderMaxPrice,
    PRICE_MIN_LIMIT,
    PRICE_STEP,
    handleReset,
    hasActiveFilters,
    activeFilterCount,
    router,
    searchParams,
    toUrl,
  };

  // Без категорий нельзя посчитать фильтр, а плитки появились бы позже товаров
  // и сдвинули бы их вниз
  const isLoading = isPoolLoading || isCategoriesLoading || isMembersLoading;
  // Список с сервера — для чистой категории без поиска, фильтров и сортировки.
  // Остаётся и тогда, когда полный список не загрузился (так бывает у Google:
  // robots.txt закрывает от него адреса с page=), и пока нет категорий: без них
  // пропали бы плитки и страница дёрнулась бы.
  if (
    preview &&
    preview.category === cat &&
    String(preview.page) === (pageParam ?? "1") &&
    (isLoading ||
      isCategoriesLoading ||
      (isPoolError && poolProducts.length === 0))
  ) {
    return (
      <CatalogPreview
        preview={preview}
        tr={tr}
        onSelect={handleTileSelect}
        getPageHref={getPageHref}
        onPageSelect={openPage}
      />
    );
  }
  if (isLoading) {
    // H1 с сервера для поисковиков: визуально скрыт, после загрузки его
    // заменяет видимый заголовок каталога
    return (
      <>
        {seoH1 ? <h1 className="sr-only">{seoH1}</h1> : null}
        <div className={styles.loader}>{tr.loading}</div>
      </>
    );
  }

  return (
    <div className={`${styles.catalogPage} container`}>
      <nav className={styles.breadcrumbs}>
        {breadcrumbs.map((crumb, i) => (
          <span key={i} className={styles.breadcrumbItem}>
            {i > 0 && (
              <ChevronRight size={14} className={styles.breadcrumbSep} />
            )}
            {crumb.href ? (
              <Link href={crumb.href} className={styles.breadcrumbLink}>
                {crumb.label}
              </Link>
            ) : (
              <span className={styles.breadcrumbCurrent}>{crumb.label}</span>
            )}
          </span>
        ))}
      </nav>

      <div className={styles.mobileFilterBar}>
        <div
          style={{
            display: "flex",
            gap: 8,
            overflowX: "auto",
            scrollbarWidth: "none",
            WebkitOverflowScrolling: "touch",
            padding: "2px 0 8px",
            msOverflowStyle: "none",
          }}
        >
          <button
            onClick={() => setMobileFilterOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 6,
              flexShrink: 0,
              padding: "9px 14px",
              borderRadius: 20,
              border:
                activeFilterCount > 0
                  ? "1.5px solid #2563EB"
                  : "1.5px solid var(--mfs-line2, #D1D5DB)",
              background: activeFilterCount > 0 ? "#2563EB" : "var(--mfs-bg, #fff)",
              color: activeFilterCount > 0 ? "#fff" : "var(--mfs-text2, #374151)",
              fontSize: 14,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            <SlidersHorizontal size={15} />
            {tr.filters}
            {activeFilterCount > 0 && (
              <span
                style={{
                  width: 18,
                  height: 18,
                  borderRadius: 9,
                  background: "#fff",
                  color: "#2563EB",
                  fontSize: 11,
                  fontWeight: 700,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {activeFilterCount}
              </span>
            )}
          </button>

          <div
            style={{
              width: 1,
              background: "var(--mfs-line2, #E5E7EB)",
              flexShrink: 0,
              margin: "4px 0",
            }}
          />

          <button
            onClick={() => {
              setMobileFilterOpen(true);
            }}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              flexShrink: 0,
              padding: "9px 14px",
              borderRadius: 20,
              border: cat ? "1.5px solid #2563EB" : "1.5px solid var(--mfs-line2, #D1D5DB)",
              background: cat ? "var(--mfs-sel, #EFF6FF)" : "var(--mfs-field, #F9FAFB)",
              color: cat ? "#2563EB" : "var(--mfs-text2, #374151)",
              fontSize: 14,
              fontWeight: cat ? 600 : 400,
              cursor: "pointer",
              maxWidth: 140,
              overflow: "hidden",
            }}
          >
            <span
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {cat || tr.category}
            </span>
            {cat ? (
              <X
                size={13}
                onClick={(e) => {
                  e.stopPropagation();
                  updateParams({ category: null });
                }}
              />
            ) : (
              <ChevronDown size={13} />
            )}
          </button>

          <button
            onClick={() => setMobileFilterOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              flexShrink: 0,
              padding: "9px 14px",
              borderRadius: 20,
              border: bnd ? "1.5px solid #2563EB" : "1.5px solid var(--mfs-line2, #D1D5DB)",
              background: bnd ? "var(--mfs-sel, #EFF6FF)" : "var(--mfs-field, #F9FAFB)",
              color: bnd ? "#2563EB" : "var(--mfs-text2, #374151)",
              fontSize: 14,
              fontWeight: bnd ? 600 : 400,
              cursor: "pointer",
              maxWidth: 130,
            }}
          >
            <span
              style={{
                overflow: "hidden",
                textOverflow: "ellipsis",
                whiteSpace: "nowrap",
              }}
            >
              {(selected[BRAND_SLUG] || []).length === 1
                ? brandSource.find(
                    (b) => String(b.id) === selected[BRAND_SLUG][0],
                  )?.name || tr.brand
                : (selected[BRAND_SLUG] || []).length > 1
                  ? `${tr.brand}: ${selected[BRAND_SLUG].length}`
                  : tr.brand}
            </span>
            {bnd ? (
              <X
                size={13}
                onClick={(e) => {
                  e.stopPropagation();
                  updateParams({ brand: null });
                }}
              />
            ) : (
              <ChevronDown size={13} />
            )}
          </button>

          <button
            onClick={() => setMobileFilterOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              flexShrink: 0,
              padding: "9px 14px",
              borderRadius: 20,
              border:
                minPriceFilter || maxPriceFilter
                  ? "1.5px solid #2563EB"
                  : "1.5px solid var(--mfs-line2, #D1D5DB)",
              background:
                minPriceFilter || maxPriceFilter ? "var(--mfs-sel, #EFF6FF)" : "var(--mfs-field, #F9FAFB)",
              color: minPriceFilter || maxPriceFilter ? "#2563EB" : "var(--mfs-text2, #374151)",
              fontSize: 14,
              fontWeight: minPriceFilter || maxPriceFilter ? 600 : 400,
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            <span>
              {minPriceFilter || maxPriceFilter
                ? `${priceRange.min.toLocaleString()}–${priceRange.max.toLocaleString()} с`
                : tr.price}
            </span>
            {minPriceFilter || maxPriceFilter ? (
              <X
                size={13}
                onClick={(e) => {
                  e.stopPropagation();
                  const p = new URLSearchParams(searchParams.toString());
                  p.delete("min_price");
                  p.delete("max_price");
                  p.delete("page");
                  router.push(toUrl(p), { scroll: false });
                }}
              />
            ) : (
              <ChevronDown size={13} />
            )}
          </button>

          {/* Сброс всего — только если есть активные */}
          {hasActiveFilters && (
            <button
              onClick={handleReset}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 5,
                flexShrink: 0,
                padding: "9px 14px",
                borderRadius: 20,
                border: "1.5px solid #FCA5A5",
                background: "#FEF2F2",
                color: "#DC2626",
                fontSize: 14,
                fontWeight: 500,
                cursor: "pointer",
                whiteSpace: "nowrap",
              }}
            >
              <X size={13} />
              {tr.reset}
            </button>
          )}
        </div>
      </div>

      <MobileFilterSheet
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        {...sharedFilterProps}
      />

      <div className={styles.layout}>
        {/* Desktop sidebar — hidden on mobile via CSS */}
        <aside className={`${styles.sidebar} ${styles.desktopOnly}`}>
          <div
            className={styles.filterTitle}
            style={{ display: "flex", justifyContent: "space-between" }}
          >
            {tr.filterTitle}
          </div>

          {/* Сначала общая категория, под ней — её подкатегории */}
          {SHOW_ROOT_CATEGORIES_FILTER &&
            (categories || []).some((c) => c.parent === null) && (
              <FilterSection title={tr.category} storageKey="category">
                <LinkList
                  options={(categories || [])
                    .filter((c) => c.parent === null && isNotEmpty(c))
                    .map((c) => ({
                      value: c.name,
                      label: label(c),
                      active: categoryTrail?.[0]?.name === c.name,
                    }))}
                  onSelect={(name) =>
                    updateParams({
                      category: categoryTrail?.[0]?.name === name ? null : name,
                      brand: null,
                    })
                  }
                  texts={tr}
                />
              </FilterSection>
            )}

          {SHOW_SUBCATEGORIES_FILTER && subcategories.length > 0 && (
            <FilterSection
              title={tr.subcategories}
              storageKey="subcategories"
              // На последнем уровне (плиток нет) — открыт, иначе свёрнут:
              // те же подкатегории уже показаны плитками справа
              defaultOpen={
                pictureSubcats.length === 0 && brandSubcats.length === 0
              }
            >
              <LinkList
                options={subcategories.map((sub) => ({
                  value: sub.name,
                  label: label(sub),
                  active: cat === sub.name,
                }))}
                onSelect={(name) =>
                  updateParams({ category: name, brand: null })
                }
                texts={tr}
              />
            </FilterSection>
          )}

          {(brandOptions.length > 0 || brandSearch) && (
            <FilterSection
              title={tr.brand}
              storageKey="brand"
              selectedCount={(selected[BRAND_SLUG] || []).length}
              onClear={() => clearFilter(BRAND_SLUG)}
              clearLabel={tr.clearFilter}
              defaultOpen
            >
              {brandOptions.length > 8 && (
                <div style={{ position: "relative", marginBottom: 8 }}>
                  <input
                    type="text"
                    placeholder={tr.brandSearch}
                    value={brandSearch}
                    onChange={(e) => setBrandSearch(e.target.value)}
                    style={{
                      width: "100%",
                      padding: "8px 32px 8px 12px",
                      border: "1px solid var(--mfs-line2, #ddd)",
                      borderRadius: "4px",
                      fontSize: "13px",
                      outline: "none",
                    }}
                  />
                  <Search
                    size={16}
                    style={{
                      position: "absolute",
                      right: "10px",
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#999",
                      pointerEvents: "none",
                    }}
                  />
                </div>
              )}
              <CheckboxList
                options={brandOptions.filter((o) =>
                  o.label.toLowerCase().includes(brandSearch.toLowerCase()),
                )}
                selected={selected[BRAND_SLUG] || []}
                onToggle={(value) => toggleFilter(BRAND_SLUG, value)}
                texts={tr}
              />
            </FilterSection>
          )}

          {/* Характеристики категории (как на Дельте) */}
          {attributeGroups.map((group, index) => (
            <FilterSection
              key={group.slug}
              title={group.title}
              storageKey={`attr_${group.slug}`}
              selectedCount={(selected[group.slug] || []).length}
              onClear={() => clearFilter(group.slug)}
              clearLabel={tr.clearFilter}
              defaultOpen={index < 3}
            >
              <CheckboxList
                options={group.options}
                selected={selected[group.slug] || []}
                onToggle={(value) => toggleFilter(group.slug, value)}
                texts={tr}
              />
            </FilterSection>
          ))}

          <FilterSection
            title={tr.price}
            storageKey="price"
            // ✕ появляется, когда цена задана; «(1)» не показываем
            selectedCount={minPriceFilter || maxPriceFilter ? 1 : 0}
            hideCount
            onClear={() => updateParams({ min_price: null, max_price: null })}
            clearLabel={tr.clearFilter}
            defaultOpen
          >
            {/* Как у Delta: «0 с.» – «495460 с.» */}
            <div className={styles.priceInputs}>
              <label className={styles.priceField}>
                <input
                  type="number"
                  inputMode="numeric"
                  min={PRICE_MIN_LIMIT}
                  max={sliderMaxPrice}
                  value={priceDraft.min}
                  onChange={(e) =>
                    setPriceDraft((prev) => ({ ...prev, min: e.target.value }))
                  }
                  onBlur={commitPriceDraft}
                  onKeyDown={handlePriceDraftKey}
                  aria-label={tr.from}
                  placeholder={tr.from}
                />
                <span className={styles.priceSuffix}>с.</span>
              </label>
              <span className={styles.priceDash}>–</span>
              <label className={styles.priceField}>
                <input
                  type="number"
                  inputMode="numeric"
                  min={PRICE_MIN_LIMIT}
                  max={sliderMaxPrice}
                  value={priceDraft.max}
                  onChange={(e) =>
                    setPriceDraft((prev) => ({ ...prev, max: e.target.value }))
                  }
                  onBlur={commitPriceDraft}
                  onKeyDown={handlePriceDraftKey}
                  aria-label={tr.to}
                  placeholder={tr.to}
                />
                <span className={styles.priceSuffix}>с.</span>
              </label>
            </div>
            <div className={styles.priceSlider}>
              <div className={styles.priceSliderTrack} />
              <div
                className={styles.priceSliderRange}
                style={{
                  left: `${priceProgressLeft}%`,
                  width: `${priceProgressRight - priceProgressLeft}%`,
                }}
              />
              <input
                type="range"
                min={PRICE_MIN_LIMIT}
                max={sliderMaxPrice}
                step={PRICE_STEP}
                value={priceRange.min}
                onChange={handleMinPriceChange}
                className={`${styles.priceThumb} ${styles.priceThumbMin}`}
                aria-label={tr.from}
              />
              <input
                type="range"
                min={PRICE_MIN_LIMIT}
                max={sliderMaxPrice}
                step={PRICE_STEP}
                value={priceRange.max}
                onChange={handleMaxPriceChange}
                className={`${styles.priceThumb} ${styles.priceThumbMax}`}
                aria-label={tr.to}
              />
            </div>
            {/* Границы цен в категории — не меняются при движении ползунков */}
            <div className={styles.priceBounds}>
              <span>{PRICE_MIN_LIMIT}с.</span>
              <span>{sliderMaxPrice}с.</span>
            </div>
          </FilterSection>

          {hasActiveFilters && (
            <button className={styles.resetBtn} onClick={handleReset}>
              {tr.reset}
            </button>
          )}
        </aside>

        <main className={styles.main}>
          <h1 className={styles.pageTitle}>{pageTitle}</h1>

          {brandSubcats.length > 0 ? (
            <BrandTiles
              brands={[...brandSubcats, ...productBrandTiles]}
              activeId={activeBrandTile?.id ?? null}
              onSelect={(b) =>
                b.ids
                  ? updateParams({
                      [paramNameFor(BRAND_SLUG)]:
                        activeBrandTile?.id === b.id ? null : b.ids.join(","),
                    })
                  : handleBrandTileSelect(b)
              }
            />
          ) : (
            // Логотипы брендов товаров категории: клик выбирает бренд,
            // повторный клик — снимает выбор
            <BrandTiles
              brands={productBrandTiles}
              activeId={activeBrandTile?.id ?? null}
              onSelect={(b) =>
                updateParams({
                  [paramNameFor(BRAND_SLUG)]:
                    activeBrandTile?.id === b.id ? null : b.ids.join(","),
                })
              }
            />
          )}

          <CategoryTiles
            items={pictureSubcats}
            getImage={getTileImage}
            onSelect={handleTileSelect}
            texts={tr}
          />

          <div className={styles.toolbar}>
            <div className={styles.toolbarControls}>
              <CatalogSelect
                label={tr.sortLabel}
                value={sort}
                options={sortOptions}
                onChange={handleSortChange}
              />
              <CatalogSelect
                label={tr.perPageLabel}
                value={pageSize}
                options={pageSizeOptions}
                onChange={handlePageSizeChange}
              />
              <span className={styles.foundCount}>
                {tr.found}: {totalCount.toLocaleString()}
              </span>
            </div>
            <div className={styles.viewToggle}>
              <LayoutGrid
                onClick={() => handleViewChange("grid")}
                className={viewMode === "grid" ? styles.active : ""}
              />
              <List
                onClick={() => handleViewChange("list")}
                className={viewMode === "list" ? styles.active : ""}
              />
              <AlignJustify
                onClick={() => handleViewChange("full")}
                className={viewMode === "full" ? styles.active : ""}
              />
            </div>
          </div>

          <div style={{ position: "relative" }}>
            <div className={`${styles.grid} ${styles[viewMode]}`}>
              {pageProducts.length > 0 ? (
                pageProducts.map((p) =>
                  viewMode === "grid" ? (
                    <Card key={p.id} product={p} />
                  ) : viewMode === "list" ? (
                    // Как у Delta: большое фото, справа название, количество, цена
                    <CatalogRowCard
                      key={p.id}
                      product={p}
                      variant="big"
                      brandName={brandsById?.[getId(p.brand)]}
                    />
                  ) : (
                    <CatalogRowCard
                      key={p.id}
                      product={p}
                      variant="compact"
                      brandName={brandsById?.[getId(p.brand)]}
                    />
                  ),
                )
              ) : (
                <div>{tr.notFound}</div>
              )}
            </div>
          </div>

          <CatalogPagination
            currentPage={currentPage}
            totalPages={totalPages}
            tr={tr}
            getHref={getPageHref}
            onSelect={handlePageChange}
          />
        </main>
      </div>
    </div>
  );
}
