// Сохранённые сметы и списки товаров. Хранятся на этом устройстве
// (в браузере), регистрация не нужна. Можно скачать снова, вернуть товары
// в корзину или удалить.
import { useSyncExternalStore } from "react";

const KEY = "baitech-saved-estimates";
const EVENT = "baitech-saved-estimates";
const EMPTY = [];
const MAX_ITEMS = 100;

let cache = null;
let cacheRaw = null;

const read = () => {
  let raw = null;
  try {
    raw = localStorage.getItem(KEY);
  } catch {
    return EMPTY;
  }
  // Один и тот же массив, пока данные не поменялись (для useSyncExternalStore)
  if (raw === cacheRaw && cache) return cache;
  cacheRaw = raw;
  try {
    const list = JSON.parse(raw || "[]");
    cache = Array.isArray(list) ? list : EMPTY;
  } catch {
    cache = EMPTY;
  }
  return cache;
};

const write = (list) => {
  try {
    localStorage.setItem(KEY, JSON.stringify(list.slice(0, MAX_ITEMS)));
  } catch {
    return false;
  }
  window.dispatchEvent(new Event(EVENT));
  return true;
};

const subscribe = (callback) => {
  const onStorage = (e) => {
    if (e.key === KEY) callback();
  };
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", onStorage);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", onStorage);
  };
};

export const useSavedEstimates = () =>
  useSyncExternalStore(subscribe, read, () => EMPTY);

const newId = () =>
  `${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;

// kind: "goods" — список товаров, "smeta" — смета
export const saveEstimate = ({ title, kind, rows, customerName }) => {
  const entry = {
    id: newId(),
    title: String(title || "").trim(),
    kind: kind === "goods" ? "goods" : "smeta",
    customerName: String(customerName || "").trim(),
    createdAt: new Date().toISOString(),
    rows: rows.map((r) => ({
      productId: r.productId ?? null,
      name: r.name,
      article: r.article,
      unit: r.unit,
      quantity: r.quantity,
      price: r.price,
      sum: r.sum,
      isBonusOnly: !!r.isBonusOnly,
      isNoPrice: !!r.isNoPrice,
    })),
  };
  return write([entry, ...read()]) ? entry : null;
};

export const removeEstimate = (id) => write(read().filter((e) => e.id !== id));
