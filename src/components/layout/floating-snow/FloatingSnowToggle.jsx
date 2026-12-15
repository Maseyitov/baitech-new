"use client";
import { useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useTranslation } from "react-i18next";
import { useHydrated } from "@/lib/useHydrated";
import {
  setSnowEnabled,
  useSnowEnabled,
  useWinterSeason,
} from "@/lib/winter/winter";
import styles from "./FloatingSnowToggle.module.scss";

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (callback) => {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

const Snowflake = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d="M12 2v20M3.34 7l17.32 10M3.34 17l17.32-10" />
    <path d="M9.5 3.5 12 6l2.5-2.5M9.5 20.5 12 18l2.5 2.5" />
    <path d="m4.2 10.1 3.4-.9-.9-3.4M19.8 13.9l-3.4.9.9 3.4" />
    <path d="m4.2 13.9 3.4.9-.9 3.4M19.8 10.1l-3.4-.9.9-3.4" />
  </svg>
);

// Кнопка рядом с WhatsApp и калькулятором: снег вкл/выкл без захода в кабинет.
// Та же настройка, что и во вкладке «Снег» личного кабинета.
export default function FloatingSnowToggle() {
  const { t } = useTranslation();
  const mounted = useHydrated();
  const isWinter = useWinterSeason();
  const enabled = useSnowEnabled();
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => true,
  );
  const [note, setNote] = useState(null);
  const timer = useRef(0);

  // Зимой и только там, где снег вообще может идти
  if (!mounted || !isWinter || reducedMotion) return null;

  const toggle = () => {
    const next = !enabled;
    setSnowEnabled(next);
    window.clearTimeout(timer.current);
    setNote({ id: Date.now(), on: next });
    timer.current = window.setTimeout(() => setNote(null), 1800);
  };

  const label = enabled ? t("snowToggle.turnOff") : t("snowToggle.turnOn");

  return createPortal(
    <div className={styles.root} data-snow-skip="">
      <button
        type="button"
        className={`${styles.btn} ${enabled ? styles.on : styles.off}`}
        onClick={toggle}
        aria-pressed={enabled}
        aria-label={label}
      >
        <span key={String(enabled)} className={styles.icon}>
          <Snowflake />
          <i className={styles.slash} />
        </span>
        <span className={styles.tooltip}>{label}</span>
      </button>

      {note && (
        <span key={note.id} className={styles.note} role="status">
          {note.on ? t("snowToggle.isOn") : t("snowToggle.isOff")}
        </span>
      )}
    </div>,
    document.body,
  );
}
