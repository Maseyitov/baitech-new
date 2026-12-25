"use client";
import { useState, useEffect, useRef, useCallback, useMemo } from "react";
import { createPortal } from "react-dom";
import { useRouter } from "next/navigation";
import { useTranslation } from "react-i18next";
import styles from "./CatalogMenu.module.scss";
import { ChevronRight, ChevronDown, Loader2 } from "lucide-react";
import { useProducts } from "@/lib/products/hooks/hooks";
import { useCleanCategories } from "@/lib/products/hooks/useCleanCategories";
import { productApi } from "@/lib/products/api/useProducts";
import { getCategoryIcon } from "./Categoryicons";
import { useSectionCategories } from "@/lib/catalog/sectionCategories";
import { withoutMenuHidden } from "@/lib/catalog/menuHidden";
import { catalogUrl, categoryHref } from "@/lib/catalog/links";

// Сколько под-подкатегорий показывать сразу. Остальные — по кнопке «Показать ещё»,
// чтобы одна длинная группа не растягивала колонку (как на Дельте)
const MAX_VISIBLE_CHILDREN = 8;

// Что показывать пользователю: чистое название (без «(delta) 2» и т.п.).
// В ссылках и запросах по-прежнему используется настоящее category.name
const label = (category) => category?.displayName || category?.name || "";

// Всплывающее окно рисуется ПОВЕРХ страницы (position: fixed, через портал),
// а не внутри прокручиваемой области. Поэтому оно не меняет высоту списка,
// не обрезается краями и не вызывает прыжков при прокрутке.
const POPUP_WIDTH = 260;
const POPUP_MAX_HEIGHT = 320;
const POPUP_GAP = 6;
const EDGE_PADDING = 8;

// Где поставить окно рядом с пунктом: справа, а если не помещается — слева
const getPopupPosition = (anchorRect, boundsRect) => {
  const rightLimit = Math.min(
    boundsRect?.right ?? window.innerWidth,
    window.innerWidth - EDGE_PADDING,
  );
  let left = anchorRect.right + POPUP_GAP;
  if (left + POPUP_WIDTH > rightLimit) {
    left = Math.max(EDGE_PADDING, anchorRect.left - POPUP_GAP - POPUP_WIDTH);
  }
  let top = anchorRect.top - 4;
  const bottomLimit = window.innerHeight - EDGE_PADDING;
  if (top + POPUP_MAX_HEIGHT > bottomLimit) {
    top = Math.max(EDGE_PADDING, bottomLimit - POPUP_MAX_HEIGHT);
  }
  return { left, top };
};

export default function Catalog({ onClose }) {
  const router = useRouter();
  const { t } = useTranslation();
  const { brands: allBrands, isLoading } = useProducts();
  // Чистое дерево: выпавшие категории на месте, без мусора в названиях,
  // пустые скрыты. Данные на сервере не меняются.
  const { categories: cleanCategories } = useCleanCategories();
  const sectionCategories = useSectionCategories(cleanCategories);
  const categories = useMemo(
    () => withoutMenuHidden(sectionCategories),
    [sectionCategories],
  );
  const [activeCategory, setActiveCategory] = useState(null);

  // Пункт, над которым открыто окно (подкатегория или под-подкатегория)
  const [hoveredSub, setHoveredSub] = useState(null);
  // Где нарисовать окно: { left, top } в координатах экрана
  const [popupPos, setPopupPos] = useState(null);
  const [subBrands, setSubBrands] = useState([]);
  const [brandsBySubId, setBrandsBySubId] = useState({});
  const [isBrandsLoading, setIsBrandsLoading] = useState(false);
  const [expandedSubs, setExpandedSubs] = useState({});

  const hideTimer = useRef(null);
  const contentRef = useRef(null);
  // Последний пункт, на который навели мышь, — чтобы поздний ответ сервера
  // не открыл окно у пункта, с которого мышь уже ушла
  const lastHoveredId = useRef(null);
  const currentCategory = activeCategory ?? categories?.[0] ?? null;

  const closePopup = useCallback(() => {
    clearTimeout(hideTimer.current);
    lastHoveredId.current = null;
    setHoveredSub(null);
    setSubBrands([]);
    setPopupPos(null);
  }, []);

  // При смене категории правая часть прокручивается в начало, окно закрывается
  const categoryId = currentCategory?.id;
  const [shownCategoryId, setShownCategoryId] = useState(categoryId);
  if (categoryId !== shownCategoryId) {
    setShownCategoryId(categoryId);
    setHoveredSub(null);
    setSubBrands([]);
    setPopupPos(null);
  }
  useEffect(() => {
    if (contentRef.current) contentRef.current.scrollTop = 0;
    clearTimeout(hideTimer.current);
    lastHoveredId.current = null;
  }, [categoryId]);

  // Таймер не должен сработать после закрытия меню
  useEffect(() => () => clearTimeout(hideTimer.current), []);

  const toggleExpanded = (id) =>
    setExpandedSubs((prev) => ({ ...prev, [id]: !prev[id] }));

  const fetchBrandsForSub = useCallback(
    async (sub) => {
      try {
        const data = await productApi.getByCategory(sub.name);
        const products = data.results || data;
        const brandIds = [...new Set(products.map((p) => p.brand))];
        return (allBrands || []).filter((brand) => brandIds.includes(brand.id));
      } catch (error) {
        console.error(error);
        return [];
      }
    },
    [allBrands],
  );

  // Запоминаем, где пункт, чтобы поставить окно рядом
  const rememberAnchor = (event) => {
    const anchorRect = event.currentTarget.getBoundingClientRect();
    const boundsRect = contentRef.current?.getBoundingClientRect();
    setPopupPos(getPopupPosition(anchorRect, boundsRect));
  };

  // Пункт с под-подкатегориями: окно со списком детей
  const handleParentMouseEnter = (event, item) => {
    clearTimeout(hideTimer.current);
    lastHoveredId.current = item.id;
    rememberAnchor(event);
    setHoveredSub(item);
    setSubBrands([]);
  };

  // Предзагружаем бренды только для "листовых" элементов:
  // — подкатегорий (уровень 2) БЕЗ своих детей
  // — всех под-подкатегорий (уровень 3)
  useEffect(() => {
    let cancelled = false;
    const preloadBrands = async () => {
      const subcategories = currentCategory?.subcategories || [];
      const leafSubs = subcategories.filter(
        (sub) => !sub.subcategories?.length,
      );
      const allChildren = subcategories.flatMap(
        (sub) => sub.subcategories || [],
      );
      const missing = [...leafSubs, ...allChildren].filter(
        (item) => !(item.id in brandsBySubId),
      );
      if (missing.length === 0) return;

      const loadedEntries = await Promise.all(
        missing.map(async (item) => [item.id, await fetchBrandsForSub(item)]),
      );
      if (cancelled) return;
      setBrandsBySubId((prev) => ({
        ...prev,
        ...Object.fromEntries(loadedEntries),
      }));
    };

    preloadBrands();
    return () => {
      cancelled = true;
    };
  }, [brandsBySubId, currentCategory, fetchBrandsForSub]);

  const handleSubMouseEnter = async (event, item) => {
    clearTimeout(hideTimer.current);
    lastHoveredId.current = item.id;
    rememberAnchor(event);

    const cachedBrands = brandsBySubId[item.id];
    if (cachedBrands) {
      if (cachedBrands.length === 0) {
        setHoveredSub(null);
        setSubBrands([]);
        return;
      }
      setHoveredSub(item);
      setSubBrands(cachedBrands);
      return;
    }

    setHoveredSub(item);
    setSubBrands([]);
    setIsBrandsLoading(true);
    const brands = await fetchBrandsForSub(item);
    setBrandsBySubId((prev) => ({ ...prev, [item.id]: brands }));
    setIsBrandsLoading(false);

    // Мышь уже ушла на другой пункт — ничего не открываем
    if (lastHoveredId.current !== item.id) return;
    if (brands.length === 0) {
      setHoveredSub(null);
      setSubBrands([]);
      return;
    }
    setSubBrands(brands);
  };

  const scheduleHide = () => {
    clearTimeout(hideTimer.current);
    hideTimer.current = setTimeout(closePopup, 150);
  };

  const handleSubMouseLeave = scheduleHide;
  const handlePopupMouseEnter = () => clearTimeout(hideTimer.current);
  const handlePopupMouseLeave = scheduleHide;

  // Начали прокручивать — окно закрываем, чтобы ничего не прыгало
  const handleContentScroll = () => {
    if (hoveredSub || popupPos) closePopup();
  };

  const handleCategoryClick = (category) => {
    onClose();
    router.push(categoryHref(category));
  };

  const handleSubcategoryClick = (subcategory) => {
    onClose();
    router.push(categoryHref(subcategory));
  };

  const handleBrandClick = (sub, brandId) => {
    onClose();
    router.push(
      catalogUrl(new URLSearchParams({ category: sub.name, brand: brandId }), [
        sub,
      ]),
    );
  };

  if (isLoading) {
    return (
      <div className={styles.overlay}>
        <Loader2 className={styles.spinner} />
      </div>
    );
  }

  const subcategories = currentCategory?.subcategories || [];

  // Что показать в окне: детей пункта или его бренды
  const popupChildren = hoveredSub?.subcategories || [];
  const popupMode = popupChildren.length > 0 ? "children" : "brands";
  const showPopup =
    Boolean(hoveredSub && popupPos) &&
    (popupMode === "children" || isBrandsLoading || subBrands.length > 0);

  const popup = showPopup
    ? createPortal(
        <div
          className={styles.brandsPopup}
          style={{
            position: "fixed",
            left: popupPos.left,
            top: popupPos.top,
            right: "auto",
            bottom: "auto",
            width: POPUP_WIDTH,
            maxHeight: POPUP_MAX_HEIGHT,
            overflowY: "auto",
            zIndex: 10000,
            transform: "none",
          }}
          onMouseEnter={handlePopupMouseEnter}
          onMouseLeave={handlePopupMouseLeave}
          onClick={(e) => e.stopPropagation()}
        >
          {popupMode === "brands" && isBrandsLoading ? (
            <div className={styles.popupLoader}>
              <Loader2 size={16} className={styles.spinner} />
            </div>
          ) : (
            <ul className={styles.brandsList}>
              {popupMode === "children"
                ? popupChildren.map((g) => (
                    <li key={g.id}>
                      <button
                        className={styles.brandItem}
                        onClick={() => handleSubcategoryClick(g)}
                      >
                        {label(g)}
                      </button>
                    </li>
                  ))
                : subBrands.map((brand) => (
                    <li key={brand.id}>
                      <button
                        className={styles.brandItem}
                        onClick={() => handleBrandClick(hoveredSub, brand.id)}
                      >
                        {brand.name}
                      </button>
                    </li>
                  ))}
            </ul>
          )}
        </div>,
        document.body,
      )
    : null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div
        onClick={(e) => e.stopPropagation()}
        className={`${styles.catalogContainer} container`}
      >
        <aside className={styles.sidebar}>
          {categories?.map((category) => (
            <button
              key={category.id}
              className={`${styles.navButton} ${currentCategory?.id === category.id ? styles.active : ""}`}
              onMouseEnter={() => setActiveCategory(category)}
              onClick={() => handleCategoryClick(category)}
              title={label(category)}
            >
              <div className={styles.navLeft}>
                <span className={styles.icon}>{getCategoryIcon(category)}</span>
                <span className={styles.label}>{label(category)}</span>
              </div>
              <ChevronRight size={14} className={styles.chevron} />
            </button>
          ))}
        </aside>

        {currentCategory && (
          <main
            className={styles.content}
            ref={contentRef}
            onScroll={handleContentScroll}
          >
            {subcategories.length > 0 ? (
              // Группы сами распределяются по колонкам сверху вниз (CSS columns),
              // поэтому колонки получаются ровными, а окно не меняет размер
              <div className={styles.columnsWrap}>
                {subcategories.map((sub) => {
                  const children = sub.subcategories || [];
                  const hasChildren = children.length > 0;
                  // Окно брендов у уровня 2 — только если у sub НЕТ своих детей
                  const hasBrands =
                    !hasChildren && (brandsBySubId[sub.id] || []).length > 0;

                  const isExpanded = Boolean(expandedSubs[sub.id]);
                  const hiddenCount = children.length - MAX_VISIBLE_CHILDREN;
                  const visibleChildren =
                    isExpanded || hiddenCount <= 0
                      ? children
                      : children.slice(0, MAX_VISIBLE_CHILDREN);

                  return (
                    <div key={sub.id} className={styles.subGroup}>
                      <button
                        className={`${styles.subTitle} ${hoveredSub?.id === sub.id ? styles.subTitleActive : ""}`}
                        onMouseEnter={(e) => {
                          if (!hasChildren) handleSubMouseEnter(e, sub);
                        }}
                        onMouseLeave={handleSubMouseLeave}
                        onClick={() => handleSubcategoryClick(sub)}
                      >
                        {label(sub)}
                        {hasBrands && (
                          <ChevronRight
                            size={13}
                            className={styles.subChevron}
                          />
                        )}
                      </button>

                      {hasChildren && (
                        <ul className={styles.subList}>
                          {visibleChildren.map((child) => {
                            const grandChildren = child.subcategories || [];
                            const hasGrand = grandChildren.length > 0;
                            const childHasBrands =
                              !hasGrand &&
                              (brandsBySubId[child.id] || []).length > 0;
                            const hasPopup = hasGrand || childHasBrands;

                            return (
                              <li key={child.id} className={styles.subGroup1}>
                                <button
                                  className={`${styles.subItem} ${hoveredSub?.id === child.id ? styles.subItemActive : ""}`}
                                  onMouseEnter={(e) =>
                                    hasGrand
                                      ? handleParentMouseEnter(e, child)
                                      : handleSubMouseEnter(e, child)
                                  }
                                  onMouseLeave={handleSubMouseLeave}
                                  onClick={() => handleSubcategoryClick(child)}
                                >
                                  {label(child)}
                                  {hasPopup && (
                                    <ChevronRight
                                      size={12}
                                      className={styles.subChevron}
                                    />
                                  )}
                                </button>
                              </li>
                            );
                          })}

                          {hiddenCount > 0 && (
                            <li>
                              <button
                                type="button"
                                className={styles.showMore}
                                onClick={() => toggleExpanded(sub.id)}
                                aria-expanded={isExpanded}
                              >
                                {isExpanded
                                  ? t("catalog.showLess", "Свернуть")
                                  : t("catalog.showMore", "Показать ещё")}
                                <ChevronDown
                                  size={13}
                                  className={`${styles.showMoreIcon} ${isExpanded ? styles.showMoreIconOpen : ""}`}
                                />
                              </button>
                            </li>
                          )}
                        </ul>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              <p className={styles.empty}>
                {t("catalog.noSubcategories", "Нет подкатегорий")}
              </p>
            )}
          </main>
        )}
      </div>
      {popup}
    </div>
  );
}
