"use client";
import { useSyncExternalStore } from "react";

// Зимний режим работает с 1 декабря до конца февраля (по времени Бишкека).
// В остальное время его нет ни на сайте, ни в настройках.
const WINTER_MONTHS = [12, 1, 2];

export const isWinterSeason = (date = new Date()) => {
  let month = date.getMonth() + 1;
  try {
    month = Number(
      new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Bishkek",
        month: "numeric",
      }).format(date),
    );
  } catch {}
  return WINTER_MONTHS.includes(month);
};

const STORAGE_KEY = "winter_snow";
const EVENT = "winter-snow-change";

const read = () => {
  try {
    return localStorage.getItem(STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
};

const subscribe = (callback) => {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
};

export const setSnowEnabled = (enabled) => {
  try {
    localStorage.setItem(STORAGE_KEY, enabled ? "on" : "off");
  } catch {}
  window.dispatchEvent(new Event(EVENT));
};

// Снег включён по умолчанию; на сервере считаем, что выключен
export const useSnowEnabled = () =>
  useSyncExternalStore(subscribe, read, () => false);

// Сила снегопада: слабый, обычный, метель
export const SNOW_LEVELS = ["light", "normal", "blizzard"];
const LEVEL_KEY = "winter_snow_level";

const readLevel = () => {
  try {
    const level = localStorage.getItem(LEVEL_KEY);
    // Первый визит — метель; выбор пользователя сохраняется
    return SNOW_LEVELS.includes(level) ? level : "blizzard";
  } catch {
    return "blizzard";
  }
};

export const setSnowLevel = (level) => {
  if (!SNOW_LEVELS.includes(level)) return;
  try {
    localStorage.setItem(LEVEL_KEY, level);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
};

export const useSnowLevel = () =>
  useSyncExternalStore(subscribe, readLevel, () => "normal");

// Сезон проверяем только в браузере, чтобы не расходиться с сервером
export const useWinterSeason = () =>
  useSyncExternalStore(
    () => () => {},
    () => isWinterSeason(),
    () => false,
  );
