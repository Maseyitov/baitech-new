"use client";
import { useMemo } from "react";
import { useTranslation } from "react-i18next";
import { useRememberedOpen } from "./useRememberedOpen";
import styles from "./ProductDescription.module.scss";

const TEXTS = {
  ru: { title: "Характеристики" },
  ky: { title: "Мүнөздөмөлөр" },
  en: { title: "Specifications" },
};

// Характеристики → [{ name, value }]
// Понимает строку «Ключ: значение» по строкам, объект { ключ: значение }
// и массив [{ name, value }]
const parseSpecs = (raw) => {
  if (!raw) return [];

  if (Array.isArray(raw)) {
    return raw
      .map((item) => ({
        name: String(item?.name ?? item?.key ?? item?.title ?? "").trim(),
        value: String(item?.value ?? "").trim(),
      }))
      .filter((row) => row.name || row.value);
  }

  if (typeof raw === "object") {
    return Object.entries(raw).map(([name, value]) => ({
      name,
      value: String(value ?? ""),
    }));
  }

  return String(raw)
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const idx = line.indexOf(":");
      if (idx <= 0 || idx > 60) return { name: "", value: line };
      return {
        name: line.slice(0, idx).trim(),
        value: line.slice(idx + 1).trim(),
      };
    });
};

export default function ProductSpecsBlock({ characteristics, productId }) {
  const { i18n } = useTranslation();
  const lang = (i18n.language || "ru").slice(0, 2);
  const tr = TEXTS[lang] || TEXTS.ru;

  // Закрыт по умолчанию; открытое на этом товаре запоминается
  const [open, toggle, ready] = useRememberedOpen(productId, "specs");
  const rows = useMemo(() => parseSpecs(characteristics), [characteristics]);

  // Нет характеристик — блок не показываем
  if (!rows.length) return null;

  return (
    <section className={styles.block}>
      <button
        type="button"
        className={styles.header}
        onClick={toggle}
        aria-expanded={open}
      >
        <h2 className={styles.title}>{tr.title}</h2>
        <svg
          className={`${styles.arrow} ${open ? styles.arrowOpen : ""} ${ready ? "" : styles.noAnim}`}
          viewBox="0 0 24 24"
          width="18"
          height="18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>

      <div
        className={`${styles.body} ${open ? styles.bodyOpen : ""} ${ready ? "" : styles.noAnim}`}
      >
        <div className={styles.inner}>
          <ul className={styles.list}>
            {rows.map((row, i) => (
              <li key={i} className={styles.line}>
                {row.name ? (
                  <>
                    <b className={styles.specName}>{row.name}:</b> {row.value}
                  </>
                ) : (
                  row.value
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
