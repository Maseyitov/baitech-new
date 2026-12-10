"use client";
import { useEffect, useState } from "react";

// Запоминаем, какие блоки (Описание / Характеристики) пользователь открыл
// на конкретном товаре. Хранится в браузере: { [id товара]: { description: true } }
const STORAGE_KEY = "productBlocksOpen";
// Сколько последних товаров помнить, чтобы хранилище не росло бесконечно
const MAX_PRODUCTS = 200;

const readAll = () => {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}") || {};
  } catch {
    return {};
  }
};

const save = (productId, block, open) => {
  try {
    const all = readAll();
    const id = String(productId);
    const entry = { ...(all[id] || {}), [block]: open };
    delete all[id];
    all[id] = entry; // последний открытый товар — в конец списка

    const ids = Object.keys(all);
    if (ids.length > MAX_PRODUCTS) {
      ids.slice(0, ids.length - MAX_PRODUCTS).forEach((old) => delete all[old]);
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
  } catch {}
};

/**
 * [open, toggle, ready]
 *  По умолчанию блок закрыт. Если на этом товаре пользователь его открыл —
 *  после обновления страницы или возврата на товар он будет открыт.
 *  ready — false, пока не прочитали сохранённое (чтобы не было анимации при загрузке)
 */
export function useRememberedOpen(productId, block, defaultOpen = false) {
  const [open, setOpen] = useState(defaultOpen);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- сохранённое состояние блока — в localStorage, читаем в браузере после монтирования
    setReady(false);
    const saved =
      productId != null ? readAll()[String(productId)]?.[block] : undefined;
    setOpen(typeof saved === "boolean" ? saved : defaultOpen);
    const frame = requestAnimationFrame(() => setReady(true));
    return () => cancelAnimationFrame(frame);
  }, [productId, block, defaultOpen]);

  const toggle = () =>
    setOpen((prev) => {
      const next = !prev;
      if (productId != null) save(productId, block, next);
      return next;
    });

  return [open, toggle, ready];
}
