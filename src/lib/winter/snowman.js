"use client";
import { useSyncExternalStore } from "react";

// Снеговик на кнопках главной: что с ним сейчас (хранится в браузере,
// поэтому обновление страницы таймер не сбрасывает)

const KEY = "winter_snowman";
const EVENT = "winter-snowman-change";

// Уронили — вернётся через 10 секунд, 30 секунд, затем минуту (1-е, 2-е, 3-е падение подряд)
const RESPAWN_SEC = [10, 30, 60];
export const COOL_MS = 60 * 60 * 1000; // обида проходит за час
export const FALLS_TO_ANGER = 3;
const FALLS_FORGET_MS = 24 * 60 * 60 * 1000; // сутки без падений — счёт с нуля

const EMPTY = { deadUntil: 0, falls: 0, lastFall: 0, angrySince: 0 };

const load = () => {
  try {
    const data = JSON.parse(localStorage.getItem(KEY) || "null");
    return data && typeof data === "object" ? { ...EMPTY, ...data } : EMPTY;
  } catch {
    return EMPTY;
  }
};

const save = (state) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {}
  cache = null;
  window.dispatchEvent(new Event(EVENT));
};

// Пользователь уронил снеговика
export const recordSnowmanFall = (now = Date.now()) => {
  const state = load();
  let falls = now - state.lastFall > FALLS_FORGET_MS ? 0 : state.falls;
  falls += 1;
  const seconds = RESPAWN_SEC[Math.min(falls, RESPAWN_SEC.length) - 1];
  const deadUntil = now + seconds * 1000;
  let { angrySince } = state;
  if (falls >= FALLS_TO_ANGER) {
    // Обиделся: вернётся красным и будет остывать сутки
    angrySince = deadUntil;
    falls = 0;
  }
  save({ deadUntil, falls, lastFall: now, angrySince });
};

// Насколько он ещё зол: 1 — только что обиделся, 0 — снова белый и добрый
export const angerAt = (state, now = Date.now()) => {
  if (!state.angrySince || now < state.angrySince) {
    // Пока лежит после третьего падения — злость ещё впереди
    return state.angrySince && now < state.angrySince ? 1 : 0;
  }
  return Math.max(0, 1 - (now - state.angrySince) / COOL_MS);
};

export const readSnowman = () => load();

// Снимок для React: тот же объект, пока данные не менялись
let cache = null;
const snapshot = () => {
  if (!cache) cache = load();
  return cache;
};

const subscribe = (callback) => {
  const onStorage = (event) => {
    if (event.key === KEY) {
      cache = null;
      callback();
    }
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
};

export const useSnowmanState = () =>
  useSyncExternalStore(subscribe, snapshot, () => EMPTY);
