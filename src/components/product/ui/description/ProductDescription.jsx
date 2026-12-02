"use client";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { formatDescription } from "./formatDescription";
import { useRememberedOpen } from "./useRememberedOpen";
import styles from "./ProductDescription.module.scss";

// Сколько строк показывать до кнопки «Показать полностью»
const VISIBLE_LINES = 12;

const TEXTS = {
  ru: {
    title: "Описание",
    more: "Показать полностью",
    less: "Свернуть",
    empty: "Описание отсутствует",
  },
  ky: {
    title: "Сүрөттөмө",
    more: "Толук көрсөтүү",
    less: "Жыйыштыруу",
    empty: "Сүрөттөмө жок",
  },
  en: {
    title: "Description",
    more: "Show more",
    less: "Show less",
    empty: "No description",
  },
};

export default function ProductDescription({ text, productId }) {
  const { i18n } = useTranslation();
  const lang = (i18n.language || "ru").slice(0, 2);
  const tr = TEXTS[lang] || TEXTS.ru;

  // Закрыт по умолчанию; открытое на этом товаре запоминается
  const [open, toggle, ready] = useRememberedOpen(productId, "description");
  const [expanded, setExpanded] = useState(false);

  const lines = useMemo(() => formatDescription(text), [text]);
  const hasMore = lines.length > VISIBLE_LINES;
  const visible = expanded ? lines : lines.slice(0, VISIBLE_LINES);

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
          {lines.length === 0 ? (
            <p className={styles.empty}>{tr.empty}</p>
          ) : (
            <ul className={styles.list}>
              {visible.map((line, i) => (
                <li key={i} className={styles.line}>
                  {line}
                </li>
              ))}
            </ul>
          )}

          {hasMore && (
            <button
              type="button"
              className={styles.more}
              onClick={() => setExpanded((v) => !v)}
            >
              {expanded ? tr.less : tr.more}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
