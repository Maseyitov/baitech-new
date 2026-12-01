"use client";
import { useEffect, useState } from "react";
import { ChevronDown, ChevronUp, LayoutGrid } from "lucide-react";
import styles from "./CategoryTiles.module.scss";

// Показ плиток (свёрнуты / развёрнуты) запоминается в браузере
const COLLAPSE_KEY = "catalogTilesCollapsed";

// Сколько брендов показывать плитками (остальные — в фильтре слева)
const MAX_BRAND_TILES = 12;

const label = (category) => category?.displayName || category?.name || "";

/**
 * Плитки подкатегорий «картинка + название», как на Дельте.
 *  items    — подкатегории текущей категории (уже без пустых)
 *  getImage — (category) => url картинки или null
 *  onSelect — (category) => открыть категорию
 */
export function CategoryTiles({ items, getImage, onSelect, texts }) {
  const [collapsed, setCollapsed] = useState(false);

  // localStorage доступен только в браузере — читаем после монтирования
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
    } catch {}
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

  return (
    <section className={styles.section}>
      <div className={styles.head}>
        <button
          type="button"
          className={styles.toggle}
          onClick={toggle}
          aria-expanded={!collapsed}
        >
          {collapsed ? `${texts.expand} (${items.length})` : texts.collapse}
          {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </button>
      </div>

      {!collapsed && (
        <div className={styles.grid}>
          {items.map((item) => {
            const image = getImage(item);
            return (
              <button
                key={item.id}
                type="button"
                className={styles.tile}
                onClick={() => onSelect(item)}
                title={label(item)}
              >
                <span className={styles.imageBox}>
                  {image ? (
                    <img src={image} alt="" loading="lazy" />
                  ) : (
                    <LayoutGrid size={36} className={styles.placeholder} />
                  )}
                </span>
                <span className={styles.name}>{label(item)}</span>
              </button>
            );
          })}
        </div>
      )}
    </section>
  );
}

/**
 * Плитка одного бренда: логотип, а если файла логотипа нет — название
 */
function BrandTile({ brand, isActive, onSelect }) {
  const [logoFailed, setLogoFailed] = useState(false);
  const logo = !logoFailed ? brand.logo || null : null;

  // Сменился бренд — пробуем логотип заново
  useEffect(() => setLogoFailed(false), [brand.logo]);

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
        onError={() => setLogoFailed(true)}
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
  // Выбирать из одного бренда смысла нет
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
