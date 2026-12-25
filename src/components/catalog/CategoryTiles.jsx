"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronDown, ChevronRight, LayoutGrid } from "lucide-react";
import { getCategoryIcon } from "../layout/catalog-menu/Categoryicons";
import styles from "./CategoryTiles.module.scss";
import { categoryHref } from "@/lib/catalog/links";

// Показ плиток (свёрнуты / развёрнуты) запоминается в браузере
const COLLAPSE_KEY = "catalogTilesCollapsed";

// Сколько брендов показывать плитками (остальные — в фильтре слева)
const MAX_BRAND_TILES = 12;

const label = (category) => category?.displayName || category?.name || "";

// Корневые категории (у них нет родителя) показываем аккуратными карточками
// с иконкой, а не случайным фото первого товара
const isRootCategory = (category) =>
  category?.parent === null || category?.parent === undefined;

// Плитка — настоящая ссылка: её видят поисковики и можно открыть в новой вкладке.
// Обычный клик обрабатывает onSelect (сохраняет сортировку и вид).
const linkProps = (item, onSelect) => ({
  href: categoryHref(item),
  prefetch: false,
  onClick: (event) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    onSelect(item);
  },
});

/**
 * Плитки подкатегорий «картинка + название», как на Дельте.
 *  items    — подкатегории текущей категории (уже без пустых)
 *  getImage — (category) => url картинки или null
 *  onSelect — (category) => открыть категорию
 */
export function CategoryTiles({ items, getImage, onSelect, texts }) {
  const [collapsed, setCollapsed] = useState(false);
  // Анимацию включаем только после первой отрисовки, чтобы сохранённое
  // «свёрнуто» не проигрывало анимацию при каждом открытии страницы
  const [animate, setAnimate] = useState(false);

  // localStorage доступен только в браузере — читаем после монтирования
  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage есть только в браузере: читаем после монтирования, иначе разметка разойдётся с серверной
      setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
    } catch {}
    const frame = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(frame);
  }, []);

  const toggle = () =>
    setCollapsed((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(COLLAPSE_KEY, next ? "1" : "0");
      } catch {}
      return next;
    });

  if (!items?.length) return null;

  const isRoot = items.every(isRootCategory);

  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <button
          type="button"
          className={styles.toggle}
          onClick={toggle}
          aria-expanded={!collapsed}
        >
          {collapsed ? texts.expand : texts.collapse}
          <ChevronDown
            size={16}
            className={`${styles.chevron} ${collapsed ? "" : styles.chevronOpen}`}
          />
        </button>
      </div>

      {/* Плавное сворачивание: высота анимируется через grid-template-rows */}
      <div
        className={`${styles.collapse} ${collapsed ? styles.collapsed : ""} ${animate ? "" : styles.noAnimation}`}
        aria-hidden={collapsed}
      >
        <div className={styles.collapseInner}>
          {isRoot ? (
            <div className={styles.rootGrid}>
              {items.map((item) => (
                <Link
                  key={item.id}
                  {...linkProps(item, onSelect)}
                  className={styles.rootCard}
                  title={label(item)}
                  tabIndex={collapsed ? -1 : undefined}
                >
                  <span className={styles.rootIcon}>
                    {getCategoryIcon(item)}
                  </span>
                  <span className={styles.rootName}>{label(item)}</span>
                  <ChevronRight size={18} className={styles.rootArrow} />
                </Link>
              ))}
            </div>
          ) : (
            <div className={styles.grid}>
              {items.map((item) => {
                const image = getImage(item);
                return (
                  <Link
                    key={item.id}
                    {...linkProps(item, onSelect)}
                    className={styles.tile}
                    title={label(item)}
                    tabIndex={collapsed ? -1 : undefined}
                  >
                    <span className={styles.imageBox}>
                      {image ? (
                        <img src={image} alt="" loading="lazy" />
                      ) : (
                        <LayoutGrid size={36} className={styles.placeholder} />
                      )}
                    </span>
                    <span className={styles.name}>{label(item)}</span>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/**
 * Плитка одного бренда: логотип, а если файла логотипа нет — название
 */
function BrandTile({ brand, isActive, onSelect }) {
  // Запоминаем, у какого логотипа не загрузился файл: сменился логотип — пробуем снова
  const [failedLogo, setFailedLogo] = useState(null);
  const logo = brand.logo && failedLogo !== brand.logo ? brand.logo : null;

  // Логотип не загрузился — плитку не показываем (бренд есть в фильтре слева)
  if (!logo) return null;

  return (
    <button
      type="button"
      className={`${styles.brand} ${isActive ? styles.brandActive : ""}`}
      onClick={() => onSelect(brand)}
      aria-pressed={isActive}
      title={brand.name}
    >
      <img
        src={logo}
        alt={brand.name}
        loading="lazy"
        onError={() => setFailedLogo(brand.logo)}
      />
    </button>
  );
}

/**
 * Плитки брендов, которые есть в текущей категории.
 *  brands   — [{ id, name, logo?, count }], уже отсортированы
 *  activeId — выбранный бренд (строка) или null
 *  onSelect — (brand) => выбрать / снять выбор
 */
export function BrandTiles({ brands, activeId, onSelect }) {
  if (!brands || brands.length < 2) return null;

  return (
    <div className={styles.brands}>
      {brands.slice(0, MAX_BRAND_TILES).map((brand) => (
        <BrandTile
          key={brand.id}
          brand={brand}
          isActive={String(brand.id) === String(activeId)}
          onSelect={onSelect}
        />
      ))}
    </div>
  );
}
