"use client";
import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { ChevronDown, Info } from "lucide-react";
import { useInView } from "@/components/about/hooks";
import { pick } from "@/lib/tx";
import styles from "./CategorySeoText.module.scss";

// Текст категории (поле seo_text из админки или categoryTexts.js) под списком товаров.
// Весь текст всегда есть в HTML с сервера — его видят поисковики; для посетителя он
// свёрнут до первых строк. text — строка или три языка (tx). Пустой текст — ничего не выводим.
export default function CategorySeoText({ title, text }) {
  const { t, i18n } = useTranslation();
  const [ref, inView] = useInView({ threshold: 0.1 });
  const boxRef = useRef(null);
  const innerRef = useRef(null);
  const [open, setOpen] = useState(false);
  const [height, setHeight] = useState(null);
  const [isLong, setIsLong] = useState(true);

  const paragraphs = String(pick(text, i18n.language) || "")
    .split(/\n\s*\n|\r\n\s*\r\n/)
    .map((p) => p.trim())
    .filter(Boolean);
  const hasText = paragraphs.length > 0;

  // Высота нужна для плавного раскрытия; короткому тексту кнопка не нужна
  useEffect(() => {
    const box = boxRef.current;
    const inner = innerRef.current;
    if (!box || !inner) return;
    const observer = new ResizeObserver(() => {
      const limit = parseFloat(
        getComputedStyle(box).getPropertyValue("--limit"),
      );
      setHeight(inner.offsetHeight);
      setIsLong(inner.offsetHeight > limit + 8);
    });
    observer.observe(inner);
    return () => observer.disconnect();
  }, [hasText]);

  if (!hasText) return null;

  const isOpen = open || !isLong;

  return (
    <section
      ref={ref}
      className={`${styles.wrap} ${inView ? styles.visible : ""}`}
    >
      <div className={styles.card}>
        {title ? (
          <div className={styles.head}>
            <span className={styles.icon} aria-hidden="true">
              <Info size={24} />
            </span>
            <h2 className={styles.title}>{title}</h2>
          </div>
        ) : null}
        <div
          ref={boxRef}
          id="category-text"
          className={`${styles.box} ${isOpen ? styles.boxOpen : ""}`}
          style={isOpen && height ? { maxHeight: height } : undefined}
        >
          <div ref={innerRef} className={styles.text}>
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>
        {isLong ? (
          <button
            type="button"
            className={styles.more}
            aria-expanded={open}
            aria-controls="category-text"
            onClick={() => setOpen((prev) => !prev)}
          >
            {open ? t("categoryText.less") : t("categoryText.more")}
            <ChevronDown
              size={16}
              className={open ? styles.chevronOpen : styles.chevron}
            />
          </button>
        ) : null}
      </div>
    </section>
  );
}
