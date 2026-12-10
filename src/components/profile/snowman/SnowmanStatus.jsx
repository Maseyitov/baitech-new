"use client";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  COOL_MS,
  FALLS_TO_ANGER,
  angerAt,
  useSnowmanState,
} from "@/lib/winter/snowman";
import styles from "./SnowmanStatus.module.scss";

// Сколько осталось: «12:05» или «5 ч 12 мин»
const formatLeft = (ms, t) => {
  const sec = Math.max(0, Math.ceil(ms / 1000));
  const h = Math.floor(sec / 3600);
  const m = Math.floor((sec % 3600) / 60);
  if (h > 0) return t("profile.account.winter.snowman.hours", { h, m });
  return `${m}:${String(sec % 60).padStart(2, "0")}`;
};

// Цвет полоски: красный, пока злится, ледяной голубой, когда добрый
const moodColor = (anger) => {
  const mix = (a, b) => Math.round(b + (a - b) * anger);
  return `rgb(${mix(226, 125)}, ${mix(69, 178)}, ${mix(63, 230)})`;
};

// Маленький снеговик для карточки
const Icon = ({ anger }) => (
  <svg viewBox="-16 -40 32 42" width="26" height="34" aria-hidden="true">
    <g>
      <circle
        cx="0"
        cy="-8"
        r="9"
        fill={anger > 0.15 ? "#f2a6a0" : "#fff"}
        stroke="#b8c6d8"
      />
      <circle
        cx="0"
        cy="-22"
        r="6.5"
        fill={anger > 0.15 ? "#f2a6a0" : "#fff"}
        stroke="#b8c6d8"
      />
      <path d="M-6 -27 Q0 -38 6 -27Z" fill="#d9262c" />
      <circle cx="0" cy="-34" r="1.8" fill="#fff" />
      <circle cx="-2.2" cy="-23" r=".9" fill="#1a1c20" />
      <circle cx="2.2" cy="-23" r=".9" fill="#1a1c20" />
      <path d="M0 -21.5 L5 -20.6 L0 -20Z" fill="#f07a1a" />
      <path
        d="M-6 -16.5 Q0 -14 6 -16.5"
        stroke="#00a651"
        strokeWidth="2.2"
        fill="none"
      />
    </g>
  </svg>
);

export default function SnowmanStatus({ snowEnabled }) {
  const { t } = useTranslation();
  const state = useSnowmanState();
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const dead = state.deadUntil > now;
  const anger = angerAt(state, now);
  const angry = anger > 0;
  const calm = 1 - anger;

  let status;
  if (dead)
    status = t("profile.account.winter.snowman.dead", {
      time: formatLeft(state.deadUntil - now, t),
    });
  else if (!snowEnabled) status = t("profile.account.winter.snowman.noSnow");
  else status = t("profile.account.winter.snowman.alive");

  let mood;
  if (!angry) mood = t("profile.account.winter.snowman.kind");
  else if (dead && now < state.angrySince)
    mood = t("profile.account.winter.snowman.offended");
  else
    mood = t("profile.account.winter.snowman.cooling", {
      time: formatLeft(state.angrySince + COOL_MS - now, t),
    });

  return (
    <div className={styles.card}>
      <div className={styles.head}>
        <span className={`${styles.icon} ${angry ? styles.iconAngry : ""}`}>
          <Icon anger={anger} />
        </span>
        <div className={styles.text}>
          <p className={styles.title}>
            {t("profile.account.winter.snowman.title")}
          </p>
          <p className={styles.note}>{status}</p>
        </div>
      </div>

      <div className={styles.row}>
        <span className={styles.label}>
          {t("profile.account.winter.snowman.falls")}
        </span>
        <span className={styles.falls}>
          {Array.from({ length: FALLS_TO_ANGER }, (_, i) => (
            <i
              key={i}
              className={i < state.falls ? styles.fallOn : undefined}
            />
          ))}
          <b>
            {t("profile.account.winter.snowman.fallsOf", {
              n: state.falls,
              total: FALLS_TO_ANGER,
            })}
          </b>
        </span>
      </div>

      <div className={styles.row}>
        <span className={styles.label}>
          {t("profile.account.winter.snowman.mood")}
        </span>
        <span className={styles.moodText}>{mood}</span>
      </div>
      <div
        className={styles.bar}
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round(calm * 100)}
        aria-label={t("profile.account.winter.snowman.mood")}
      >
        <span
          style={{
            width: `${Math.max(4, calm * 100)}%`,
            backgroundColor: moodColor(anger),
          }}
        />
      </div>
      <p className={styles.hint}>{t("profile.account.winter.snowman.hint")}</p>
    </div>
  );
}
