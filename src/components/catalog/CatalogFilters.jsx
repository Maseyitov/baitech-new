"use client";
import { useEffect, useState } from "react";
import { ChevronDown, X, Check } from "lucide-react";
import styles from "./CatalogFilters.module.scss";

// ─── Запоминаем, какие разделы фильтра открыты ───────────────────────────────
// Одно общее хранилище на все категории: закрыл «Бренд» — он закрыт везде,
// и после обновления страницы тоже.
const OPEN_STATE_KEY = "catalogFilterSectionsOpen";

const readOpenState = () => {
  try {
    return JSON.parse(localStorage.getItem(OPEN_STATE_KEY) || "{}") || {};
  } catch {
    return {};
  }
};

const saveOpenState = (key, open) => {
  try {
    const state = readOpenState();
    state[key] = open;
    localStorage.setItem(OPEN_STATE_KEY, JSON.stringify(state));
  } catch {}
};

/**
 * Сворачиваемый раздел фильтра, как на Дельте:
 * «Микрофон (2) ✕ ⌄» — счётчик выбранного и кнопка сброса только этого раздела.
 *  storageKey — под каким именем запомнить открыт/закрыт (например "brand").
 *               Первый раз раздел открыт по defaultOpen, дальше — как оставил пользователь.
 */
export function FilterSection({
  title,
  storageKey,
  selectedCount = 0,
  hideCount = false,
  onClear,
  clearLabel,
  defaultOpen = false,
  children,
}) {
  const [open, setOpen] = useState(defaultOpen || selectedCount > 0);
  // Без анимации, пока не прочитали сохранённое состояние
  const [ready, setReady] = useState(false);

  // localStorage есть только в браузере — читаем после монтирования
  useEffect(() => {
    if (storageKey) {
      const saved = readOpenState()[storageKey];
      if (typeof saved === "boolean") setOpen(saved || selectedCount > 0);
    }
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [storageKey]);

  // Выбрали что-то в свёрнутом разделе (например, ссылкой) — раскрываем
  useEffect(() => {
    if (selectedCount > 0) setOpen(true);
  }, [selectedCount]);

  const toggle = () =>
    setOpen((prev) => {
      const next = !prev;
      if (storageKey) saveOpenState(storageKey, next);
      return next;
    });

  return (
    <div className={styles.section}>
      <div className={styles.head}>
        <button
          type="button"
          className={styles.headButton}
          onClick={toggle}
          aria-expanded={open}
        >
          <span className={styles.title}>
            {title}
            {selectedCount > 0 && !hideCount && (
              <span className={styles.badge}>({selectedCount})</span>
            )}
          </span>
          <ChevronDown
            size={16}
            className={`${styles.chevron} ${open ? styles.chevronOpen : ""} ${ready ? "" : styles.noAnim}`}
          />
        </button>
        {selectedCount > 0 && onClear && (
          <button
            type="button"
            className={styles.clear}
            onClick={onClear}
            aria-label={clearLabel}
            title={clearLabel}
          >
            <X size={12} />
          </button>
        )}
      </div>

      <div
        className={`${styles.body} ${open ? styles.bodyOpen : ""} ${ready ? "" : styles.noAnim}`}
      >
        <div className={styles.bodyInner}>{children}</div>
      </div>
    </div>
  );
}

/**
 * Список значений с галочками.
 *  options  — [{ value, label, count }]
 *  selected — массив выбранных value
 *  onToggle — (value) => void
 * Значения без товаров скрыты (кроме уже выбранных). Количество не показываем.
 */
export function CheckboxList({
  options,
  selected = [],
  onToggle,
  maxVisible = 6,
  texts,
}) {
  const [expanded, setExpanded] = useState(false);

  const visibleOptions = options.filter(
    (o) => o.count > 0 || selected.includes(o.value),
  );
  const hidden = visibleOptions.length - maxVisible;
  const shown =
    expanded || hidden <= 0
      ? visibleOptions
      : visibleOptions.slice(0, maxVisible);

  if (visibleOptions.length === 0) {
    return <div className={styles.empty}>{texts.notMatched}</div>;
  }

  return (
    <div className={styles.list}>
      {shown.map((option) => {
        const checked = selected.includes(option.value);
        return (
          <label
            key={option.value}
            className={`${styles.option} ${checked ? styles.optionChecked : ""}`}
          >
            <input
              type="checkbox"
              className={styles.nativeCheckbox}
              checked={checked}
              onChange={() => onToggle(option.value)}
            />
            <span className={styles.box} aria-hidden="true">
              {checked && <Check size={12} strokeWidth={3} />}
            </span>
            <span className={styles.label}>{option.label}</span>
          </label>
        );
      })}

      {hidden > 0 && (
        <button
          type="button"
          className={styles.more}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? texts.showLess : `${texts.showMore} (${hidden})`}
          <ChevronDown
            size={13}
            className={`${styles.chevron} ${expanded ? styles.chevronOpen : ""}`}
          />
        </button>
      )}
    </div>
  );
}

/**
 * Список категорий-ссылок (без галочек): первые N, остальные — «Показать ещё».
 *  options  — [{ value, label, active }]
 *  onSelect — (value) => void
 */
export function LinkList({ options, onSelect, maxVisible = 6, texts }) {
  const [expanded, setExpanded] = useState(false);
  // Активный пункт всегда виден, даже если он дальше первых N
  const activeIndex = options.findIndex((o) => o.active);
  const limit = Math.max(maxVisible, activeIndex + 1);
  const hidden = options.length - limit;
  const shown = expanded || hidden <= 0 ? options : options.slice(0, limit);

  if (options.length === 0) return null;

  return (
    <div className={styles.list}>
      {shown.map((option) => (
        <button
          key={option.value}
          type="button"
          className={`${styles.link} ${option.active ? styles.linkActive : ""}`}
          onClick={() => onSelect(option.value)}
          aria-current={option.active ? "true" : undefined}
        >
          {option.label}
        </button>
      ))}

      {hidden > 0 && (
        <button
          type="button"
          className={styles.more}
          onClick={() => setExpanded((prev) => !prev)}
        >
          {expanded ? texts.showLess : `${texts.showMore} (${hidden})`}
          <ChevronDown
            size={13}
            className={`${styles.chevron} ${expanded ? styles.chevronOpen : ""}`}
          />
        </button>
      )}
    </div>
  );
}
