"use client";
import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { followSystemTheme, setTheme, useTheme } from "@/lib/theme/theme";
import styles from "./ThemeToggle.module.scss";

// Переключатель темы: день с облаками ↔ ночь со звёздами, солнце превращается в луну
export default function ThemeToggle() {
  const { t } = useTranslation();
  const theme = useTheme();
  const isDark = theme === "dark";

  useEffect(() => followSystemTheme(), []);

  const toggle = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTheme(isDark ? "light" : "dark", {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    });
  };

  return (
    <button
      type="button"
      role="switch"
      aria-checked={isDark}
      aria-label={isDark ? t("header.themeLight") : t("header.themeDark")}
      title={isDark ? t("header.themeLight") : t("header.themeDark")}
      className={`${styles.toggle} ${isDark ? styles.dark : ""}`}
      onClick={toggle}
    >
      <span className={styles.sky} aria-hidden="true">
        <span className={`${styles.cloud} ${styles.cloud1}`} />
        <span className={`${styles.cloud} ${styles.cloud2}`} />
        <span className={`${styles.star} ${styles.star1}`} />
        <span className={`${styles.star} ${styles.star2}`} />
        <span className={`${styles.star} ${styles.star3}`} />
        <span className={`${styles.star} ${styles.star4}`} />
      </span>
      <span className={styles.knob} aria-hidden="true">
        <span className={styles.crater1} />
        <span className={styles.crater2} />
        <span className={styles.crater3} />
      </span>
    </button>
  );
}
