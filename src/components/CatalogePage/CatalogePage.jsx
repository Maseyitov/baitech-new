"use client";
import { useState, useMemo, useEffect, useRef } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { useProducts } from "@/lib/products/hooks/hooks";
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
import ProductCard from "./ProductCard";
import FullProductCard from "./FullProductCard";
import Card from "../ui/card/Card";
import { CategoryTiles, BrandTiles } from "./CategoryTiles";
import { getBrandLogo, getBrandLogoKey } from "./brandLogos";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  searchProducts,
  buildCategoryNameMap,
  buildBrandNameMap,
} from "@/lib/products/search";
import { useSearchProductsPool } from "@/lib/products/hooks/useSearchProductsPool";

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
    collapse: "Свернуть",
    expand: "Показать категории",
    searchResults: "Результаты поиска",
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
    collapse: "Collapse",
    expand: "Show categories",
    searchResults: "Search results",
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
    collapse: "Жыйноо",
    expand: "Категорияларды көрсөтүү",
    searchResults: "Издөө натыйжалары",
  },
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

// ─── Mobile Filter Bottom Sheet ───────────────────────────────────────────────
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
  filteredBrands,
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
}) {
  const sheetRef = useRef(null);
  const dragStartY = useRef(null);
  const [dragOffset, setDragOffset] = useState(0);
  const [activeSection, setActiveSection] = useState(null);

  // ── Локальный черновик выбора — не меняет URL пока не нажат «Применить»
  const [draftCat, setDraftCat] = useState(cat);
  const [draftBnd, setDraftBnd] = useState(bnd);
  const [draftPrice, setDraftPrice] = useState({
    min: priceRange.min,
    max: priceRange.max,
  });

  // Синхронизируем черновик при открытии sheet
  useEffect(() => {
    if (isOpen) {
      setDraftCat(cat);
      setDraftBnd(bnd);
      setDraftPrice({ min: priceRange.min, max: priceRange.max });
    }
  }, [isOpen]);

  const draftProgressLeft =
    ((draftPrice.min - PRICE_MIN_LIMIT) /
      Math.max(1, sliderMaxPrice - PRICE_MIN_LIMIT)) *
    100;
  const draftProgressRight =
    ((draftPrice.max - PRICE_MIN_LIMIT) /
      Math.max(1, sliderMaxPrice - PRICE_MIN_LIMIT)) *
    100;

  const hasDraftChanges =
    draftCat !== cat ||
    draftBnd !== bnd ||
    draftPrice.min !== priceRange.min ||
    draftPrice.max !== priceRange.max;

  const handleApply = () => {
    const params = new URLSearchParams(searchParams.toString());
    if (draftCat) params.set("category", draftCat);
    else params.delete("category");
    if (draftBnd) params.set("brand", draftBnd);
    else params.delete("brand");
    if (draftPrice.min > PRICE_MIN_LIMIT)
      params.set("min_price", String(draftPrice.min));
    else params.delete("min_price");
    if (draftPrice.max < sliderMaxPrice)
      params.set("max_price", String(draftPrice.max));
    else params.delete("max_price");
    // Фильтры поменялись — начинаем с первой страницы
    params.delete("page");
    const queryString = params.toString();
    router.push(queryString ? `?${queryString}` : "/catalog", {
      scroll: false,
    });
    onClose();
  };

  const handleDraftReset = () => {
    setDraftCat(null);
    setDraftBnd(null);
    setDraftPrice({ min: PRICE_MIN_LIMIT, max: sliderMaxPrice });
  };

  const hasDraftActive =
    draftCat ||
    draftBnd ||
    draftPrice.min > PRICE_MIN_LIMIT ||
    draftPrice.max < sliderMaxPrice;

  // Drag-to-close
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
    subcategories.length > 0 && { key: "sub", label: tr.subcategories },
    { key: "cat", label: tr.category },
    { key: "brand", label: tr.brand },
    { key: "price", label: tr.price },
  ].filter(Boolean);

  return (
    <>
      {/* Backdrop */}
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

      {/* Sheet */}
      <div
        ref={sheetRef}
        style={{
          position: "fixed",
          left: 0,
          right: 0,
          bottom: 0,
          zIndex: 100001,
          background: "#fff",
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
        {/* Drag handle + header */}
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
              background: "#D1D5DB",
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
            <span style={{ fontWeight: 700, fontSize: 18, color: "#111" }}>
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
                background: "#F3F4F6",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X size={16} color="#374151" />
            </button>
          </div>
        </div>

        {/* Section tabs */}
        <div
          style={{
            borderBottom: "1px solid #F3F4F6",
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
                  color: activeSection === s.key ? "#2563EB" : "#6B7280",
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

        {/* Scrollable content */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "16px",
            WebkitOverflowScrolling: "touch",
          }}
        >
          {/* Subcategories */}
          {(activeSection === "sub" || activeSection === null) &&
            subcategories.length > 0 && (
              <div style={{ marginBottom: 24 }}>
                {activeSection === null && (
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#9CA3AF",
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
                            : "1.5px solid #E5E7EB",
                          background: selected ? "#EFF6FF" : "#F9FAFB",
                          color: selected ? "#2563EB" : "#374151",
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

          {/* Category */}
          {(activeSection === "cat" || activeSection === null) && (
            <div style={{ marginBottom: 24 }}>
              {activeSection === null && (
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#9CA3AF",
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
                    border: "1.5px solid #E5E7EB",
                    borderRadius: 10,
                    fontSize: 14,
                    outline: "none",
                    boxSizing: "border-box",
                    background: "#F9FAFB",
                  }}
                />
                <Search
                  size={16}
                  style={{
                    position: "absolute",
                    right: 12,
                    top: "50%",
                    transform: "translateY(-50%)",
                    color: "#9CA3AF",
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
                          background: selected ? "#EFF6FF" : "transparent",
                          transition: "background 0.12s",
                        }}
                      >
                        <span
                          style={{
                            fontSize: 15,
                            color: selected ? "#2563EB" : "#111",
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
                            border: selected ? "none" : "1.5px solid #D1D5DB",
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
                      color: "#9CA3AF",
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

          {/* Brand */}
          {(activeSection === "brand" || activeSection === null) &&
            (brandSource.length > 0 || brandSearch) && (
              <div style={{ marginBottom: 24 }}>
                {activeSection === null && (
                  <div
                    style={{
                      fontSize: 13,
                      fontWeight: 600,
                      color: "#9CA3AF",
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
                      border: "1.5px solid #E5E7EB",
                      borderRadius: 10,
                      fontSize: 14,
                      outline: "none",
                      boxSizing: "border-box",
                      background: "#F9FAFB",
                    }}
                  />
                  <Search
                    size={16}
                    style={{
                      position: "absolute",
                      right: 12,
                      top: "50%",
                      transform: "translateY(-50%)",
                      color: "#9CA3AF",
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
                  {filteredBrands.length > 0 ? (
                    filteredBrands.map((brand) => {
                      const selected = draftBnd === String(brand.id);
                      return (
                        <label
                          key={brand.id}
                          onClick={() =>
                            setDraftBnd(selected ? null : String(brand.id))
                          }
                          style={{
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            padding: "12px 14px",
                            borderRadius: 10,
                            cursor: "pointer",
                            background: selected ? "#EFF6FF" : "transparent",
                            transition: "background 0.12s",
                          }}
                        >
                          <span
                            style={{
                              fontSize: 15,
                              color: selected ? "#2563EB" : "#111",
                              fontWeight: selected ? 600 : 400,
                            }}
                          >
                            {brand.name}
                          </span>
                          <div
                            style={{
                              width: 22,
                              height: 22,
                              borderRadius: 11,
                              border: selected ? "none" : "1.5px solid #D1D5DB",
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
                        color: "#9CA3AF",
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

          {/* Price */}
          {(activeSection === "price" || activeSection === null) && (
            <div style={{ marginBottom: 24 }}>
              {activeSection === null && (
                <div
                  style={{
                    fontSize: 13,
                    fontWeight: 600,
                    color: "#9CA3AF",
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

        {/* Bottom action bar */}
        <div
          style={{
            padding: "12px 16px",
            borderTop: "1px solid #F3F4F6",
            display: "flex",
            gap: 10,
            flexShrink: 0,
            background: "#fff",
          }}
        >
          {hasDraftActive && (
            <button
              onClick={handleDraftReset}
              style={{
                flex: 1,
                padding: "14px",
                borderRadius: 12,
                border: "1.5px solid #E5E7EB",
                background: "#fff",
                color: "#374151",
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
              background: hasDraftChanges ? "#2563EB" : "#93C5FD",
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

// ─── Main Component ────────────────────────────────────────────────────────────
export default function CatalogPage() {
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

  const searchParams = useSearchParams();
  const router = useRouter();
  const { i18n } = useTranslation();
  const localeKey = (i18n.resolvedLanguage || i18n.language || "ru").split(
    "-",
  )[0];
  const tr = CATALOG_TEXTS[localeKey] || CATALOG_TEXTS.ru;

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

  const {
    brands: allBrands,
    categories,
    isInitialLoading: isCategoriesLoading,
  } = useProducts();
  const categoriesById = useMemo(
    () => buildCategoryNameMap(categories),
    [categories],
  );
  const brandsById = useMemo(() => buildBrandNameMap(allBrands), [allBrands]);

  // Все товары загружаются один раз (тот же список, что у поиска в шапке)
  // и кэшируются. Категория, бренд, сортировка, цена и страницы считаются
  // в браузере. ВАЖНО: сам список фильтры НЕ учитывает — фильтруем ниже.
  const { data: poolProducts = [], isLoading: isPoolLoading } =
    useSearchProductsPool();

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

  // Товары выбранной категории (ещё без фильтра бренда)
  const categoryProducts = useMemo(() => {
    if (categoryNotFound) return [];
    if (!categoryIds) return poolProducts;
    return poolProducts.filter((p) =>
      categoryIds.has(String(getId(p.category))),
    );
  }, [poolProducts, categoryIds, categoryNotFound]);

  // + фильтр бренда
  const filteredPool = useMemo(
    () =>
      bnd
        ? categoryProducts.filter((p) => String(getId(p.brand)) === String(bnd))
        : categoryProducts,
    [categoryProducts, bnd],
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
    if (isPoolLoading || pageParam === null) return;
    const wanted = currentPage > 1 ? String(currentPage) : null;
    if (pageParam === wanted) return;
    const params = new URLSearchParams(searchParams.toString());
    if (wanted) params.set("page", wanted);
    else params.delete("page");
    const queryString = params.toString();
    router.replace(queryString ? `?${queryString}` : "/catalog", {
      scroll: false,
    });
  }, [isPoolLoading, pageParam, currentPage, searchParams, router]);

  // Бренды выбранной категории — по ВСЕМ её товарам (раньше бралась
  // только первая страница с сервера, и часть брендов терялась)
  const categoryBrands = useMemo(() => {
    if (!cat) return allBrands || [];
    const brandIds = new Set(
      categoryProducts.map((p) => String(getId(p.brand))),
    );
    return (allBrands || []).filter((b) => brandIds.has(String(b.id)));
  }, [cat, categoryProducts, allBrands]);

  // ─── Плитки (как на Дельте) ───────────────────────────────────────────────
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
      const id = String(getId(p.category));
      const prev = map.get(id);
      if (!prev || (!prev.available && p.is_available !== false)) {
        map.set(id, { image, available: p.is_available !== false });
      }
    });
    return map;
  }, [poolProducts]);

  // Картинка плитки: своя картинка категории (появится с бэка, этап 2),
  // иначе фото товара из неё самой или из её подкатегорий
  const getTileImage = (category) => {
    if (category?.image) return category.image;
    const stack = [category];
    while (stack.length) {
      const node = stack.shift();
      const found = imageByCategoryId.get(String(node.id));
      if (found) return found.image;
      stack.push(...(node.subcategories || []));
    }
    return null;
  };

  // Бренды категории для плиток: по числу товаров, больше — левее
  const brandTiles = useMemo(() => {
    if (!cat) return [];
    const counts = new Map();
    categoryProducts.forEach((p) => {
      const id = String(getId(p.brand));
      counts.set(id, (counts.get(id) || 0) + 1);
    });
    const sorted = categoryBrands
      .map((b) => ({
        ...b,
        count: counts.get(String(b.id)) || 0,
        logo: getBrandLogo(b),
      }))
      .sort((a, b) => b.count - a.count);
    // Если на бэке остались дубли брендов («Dahua» и «DAHUA») —
    // показываем один логотип (тот, у которого больше товаров)
    const seen = new Set();
    // Плитками — только бренды с логотипом (как на Дельте).
    // Остальные бренды доступны в фильтре «Бренд» слева.
    return sorted.filter((b) => {
      if (!b.logo) return false;
      const key =
        getBrandLogoKey(b.name) ||
        String(b.name || "")
          .toLowerCase()
          .replace(/[^a-z0-9а-яё]/g, "");
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
  }, [cat, categoryProducts, categoryBrands]);

  // Заголовок над товарами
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
        href: isLast ? null : `/catalog?category=${encodeURIComponent(c.name)}`,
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

  const filteredBrands = useMemo(
    () =>
      brandSource.filter((b) =>
        b.name.toLowerCase().includes(brandSearch.toLowerCase()),
      ),
    [brandSource, brandSearch],
  );

  // Любое изменение фильтров/сортировки возвращает на 1-ю страницу,
  // если только сама страница не меняется в этом же вызове
  const updateParams = (newParams, { replace = false } = {}) => {
    const params = new URLSearchParams(searchParams.toString());
    Object.entries(newParams).forEach(([key, value]) => {
      if (value) params.set(key, String(value));
      else params.delete(key);
    });
    if (!("page" in newParams)) params.delete("page");
    const queryString = params.toString();
    const url = queryString ? `?${queryString}` : "/catalog";
    if (replace) router.replace(url, { scroll: false });
    else router.push(url, { scroll: false });
  };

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
      const queryString = params.toString();
      router.replace(queryString ? `?${queryString}` : "/catalog", {
        scroll: false,
      });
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

  const handleBrandTileSelect = (brand) => {
    updateParams({
      brand: String(brand.id) === String(bnd) ? null : brand.id,
    });
  };

  const handlePageChange = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    updateParams({ page: page > 1 ? page : null });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const hasActiveFilters =
    cat ||
    bnd ||
    query ||
    searchParams.get("min_price") ||
    searchParams.get("max_price");

  // Count active filters for badge
  const activeFilterCount = [
    cat,
    bnd,
    searchParams.get("min_price") || searchParams.get("max_price"),
    query,
  ].filter(Boolean).length;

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
    filteredBrands,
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
  };

  // Пока не загрузились категории, фильтр по категории посчитать нельзя
  if (isPoolLoading || (cat && isCategoriesLoading)) {
    return <div className={styles.loader}>{tr.loading}</div>;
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

      {/* ── Mobile filter bar ── */}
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
          {/* Все фильтры — всегда первым */}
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
                  : "1.5px solid #D1D5DB",
              background: activeFilterCount > 0 ? "#2563EB" : "#fff",
              color: activeFilterCount > 0 ? "#fff" : "#374151",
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

          {/* Разделитель */}
          <div
            style={{
              width: 1,
              background: "#E5E7EB",
              flexShrink: 0,
              margin: "4px 0",
            }}
          />

          {/* Категория — дропдаун-пилюля */}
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
              border: cat ? "1.5px solid #2563EB" : "1.5px solid #D1D5DB",
              background: cat ? "#EFF6FF" : "#F9FAFB",
              color: cat ? "#2563EB" : "#374151",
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

          {/* Бренд — пилюля */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 5,
              flexShrink: 0,
              padding: "9px 14px",
              borderRadius: 20,
              border: bnd ? "1.5px solid #2563EB" : "1.5px solid #D1D5DB",
              background: bnd ? "#EFF6FF" : "#F9FAFB",
              color: bnd ? "#2563EB" : "#374151",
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
              {bnd
                ? brandSource.find((b) => String(b.id) === bnd)?.name || bnd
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

          {/* Цена — пилюля */}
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
                  : "1.5px solid #D1D5DB",
              background:
                minPriceFilter || maxPriceFilter ? "#EFF6FF" : "#F9FAFB",
              color: minPriceFilter || maxPriceFilter ? "#2563EB" : "#374151",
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
                  const qs = p.toString();
                  router.push(qs ? `?${qs}` : "/catalog", { scroll: false });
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

      {/* Mobile Filter Sheet */}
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

          {subcategories.length > 0 && (
            <div className={styles.filterSection}>
              <div className={styles.filterGroup}>
                {tr.subcategories} <ChevronDown size={14} />
              </div>
              <div className={styles.subcategoryList}>
                {subcategories.map((sub) => (
                  <button
                    key={sub.id}
                    className={`${styles.subcategoryItem} ${cat === sub.name ? styles.subcategoryActive : ""}`}
                    onClick={() =>
                      updateParams({ category: sub.name, brand: null })
                    }
                  >
                    {sub.name}
                  </button>
                ))}
              </div>
            </div>
          )}

          {((categories?.length || 0) > 0 || categorySearch) && (
            <div className={styles.filterSection}>
              <div className={styles.filterGroup}>
                {tr.category} <ChevronDown size={14} />
              </div>
              <div
                style={{
                  position: "relative",
                  marginTop: "10px",
                  marginBottom: "10px",
                }}
              >
                <input
                  type="text"
                  placeholder={tr.categorySearch}
                  value={categorySearch}
                  onChange={(e) => setCategorySearch(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 32px 8px 12px",
                    border: "1px solid #ddd",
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
              <div className={styles.scrollArea}>
                {filteredCategories.length > 0 ? (
                  filteredCategories.map((category) => (
                    <label key={category.id} className={styles.checkbox}>
                      <input
                        type="radio"
                        name="category"
                        checked={cat === category.name}
                        onChange={() =>
                          updateParams({
                            category:
                              cat === category.name ? null : category.name,
                            brand: null,
                          })
                        }
                      />
                      <span>{category.name}</span>
                    </label>
                  ))
                ) : (
                  <div className={styles.emptySearch}>{tr.notMatched}</div>
                )}
              </div>
            </div>
          )}

          {((brandSource.length || 0) > 0 || brandSearch) && (
            <div className={styles.filterSection}>
              <div className={styles.filterGroup}>
                {tr.brand} <ChevronDown size={14} />
              </div>
              <div
                style={{
                  position: "relative",
                  marginTop: "10px",
                  marginBottom: "10px",
                }}
              >
                <input
                  type="text"
                  placeholder={tr.brandSearch}
                  value={brandSearch}
                  onChange={(e) => setBrandSearch(e.target.value)}
                  style={{
                    width: "100%",
                    padding: "8px 32px 8px 12px",
                    border: "1px solid #ddd",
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
              <div className={styles.scrollArea}>
                {filteredBrands.length > 0 ? (
                  filteredBrands.map((brand) => (
                    <label key={brand.id} className={styles.checkbox}>
                      <input
                        type="radio"
                        name="brand"
                        checked={bnd === String(brand.id)}
                        onChange={() =>
                          updateParams({
                            brand: bnd === String(brand.id) ? null : brand.id,
                          })
                        }
                      />
                      <span>{brand.name}</span>
                    </label>
                  ))
                ) : (
                  <div className={styles.emptySearch}>{tr.notMatched}</div>
                )}
              </div>
            </div>
          )}

          <div className={styles.filterSection}>
            <div className={styles.filterGroup}>
              {tr.price} <ChevronDown size={14} />
            </div>
            <div className={styles.priceInputs}>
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
              <span className={styles.priceDash}>—</span>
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
              <span className={styles.priceCurrency}>с</span>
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
          </div>

          {hasActiveFilters && (
            <button className={styles.resetBtn} onClick={handleReset}>
              {tr.reset}
            </button>
          )}
        </aside>

        <main className={styles.main}>
          <h1 className={styles.pageTitle}>{pageTitle}</h1>

          <BrandTiles
            brands={brandTiles}
            activeId={bnd}
            onSelect={handleBrandTileSelect}
          />

          <CategoryTiles
            items={tileItems}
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
                    <ProductCard key={p.id} product={p} viewMode={viewMode} />
                  ) : (
                    <FullProductCard key={p.id} product={p} />
                  ),
                )
              ) : (
                <div>{tr.notFound}</div>
              )}
            </div>
          </div>

          {totalPages > 1 && (
            <div className={styles.pagination}>
              <button
                type="button"
                className={`${styles.pageBtn} ${styles.pageNavBtn}`}
                onClick={() => handlePageChange(currentPage - 1)}
                disabled={currentPage === 1}
                aria-label={tr.prev}
              >
                <ChevronLeft size={16} />
              </button>

              {getPaginationItems(currentPage, totalPages).map((item, index) =>
                item === "ellipsis" ? (
                  <span key={`dots-${index}`} className={styles.dots}>
                    ...
                  </span>
                ) : (
                  <button
                    key={item}
                    type="button"
                    className={`${styles.pageBtn} ${currentPage === item ? styles.pageBtnActive : ""}`}
                    onClick={() => handlePageChange(item)}
                  >
                    {item}
                  </button>
                ),
              )}

              <button
                type="button"
                className={`${styles.pageBtn} ${styles.pageNavBtn}`}
                onClick={() => handlePageChange(currentPage + 1)}
                disabled={currentPage === totalPages}
                aria-label={tr.next}
              >
                <ChevronRight size={16} />
              </button>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
