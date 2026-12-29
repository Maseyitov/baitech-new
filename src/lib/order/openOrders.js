// Какие заказы раскрыты в списке. Первые три захода верхний заказ открыт сам —
// чтобы было понятно, что строки раскрываются, — дальше все закрыты.
"use client";
import { useEffect, useState } from "react";
import { getTokenPayload } from "@/lib/api/client";

const AUTO_OPEN_VISITS = 3;

// Заказы, открытые в момент перехода на товар: по «Назад» возвращаем их как были
const leftOpen = new Map();

// Считаем для каждого аккаунта отдельно: id покупателя лежит внутри токена
const getAccountId = () => getTokenPayload()?.user_id ?? "me";

export const useOpenOrders = (listName, orders) => {
  const [storageKey] = useState(
    () => `ordersAutoOpen:${listName}:${getAccountId()}`,
  );
  const [restored] = useState(() => leftOpen.get(storageKey));
  const [visits] = useState(
    () => Number(localStorage.getItem(storageKey)) || 0,
  );
  const [toggled, setToggled] = useState(restored || {});
  const autoOpen = !restored && visits < AUTO_OPEN_VISITS;
  const hasOrders = orders.length > 0;

  useEffect(() => {
    leftOpen.delete(storageKey);
  }, [storageKey]);

  useEffect(() => {
    if (!autoOpen || !hasOrders) return;
    try {
      localStorage.setItem(storageKey, String(visits + 1));
    } catch {
      // Память браузера закрыта — просто не считаем заходы
    }
  }, [autoOpen, hasOrders, storageKey, visits]);

  const isOpen = (id) => toggled[id] ?? (autoOpen && id === orders[0]?.id);

  return {
    isOpen,
    toggle: (id) => setToggled((prev) => ({ ...prev, [id]: !isOpen(id) })),
    rememberOpen: (id) => leftOpen.set(storageKey, { ...toggled, [id]: true }),
  };
};
