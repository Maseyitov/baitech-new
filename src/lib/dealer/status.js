"use client";
import { useEffect, useState } from "react";
import { useDealerApplication } from "./hook";
import { getApplicationState } from "./api";

// Повторную заявку после отказа можно отправить через сутки
export const REAPPLY_COOLDOWN_MS = 24 * 60 * 60 * 1000;
const JUST_SENT_MS = 5 * 60 * 1000;

// Браузер помнит, что заявка отправлялась. Если админ удалил заявку,
// бэк отвечает «заявки нет» — тогда показываем это как отказ.
const storageKey = (userId) => `dealer_application_${userId ?? "me"}`;

export const readDealerMemory = (userId) => {
  if (typeof window === "undefined") return null;
  try {
    return JSON.parse(localStorage.getItem(storageKey(userId)) || "null");
  } catch {
    return null;
  }
};

export const writeDealerMemory = (userId, value) => {
  if (typeof window === "undefined") return;
  try {
    if (value) localStorage.setItem(storageKey(userId), JSON.stringify(value));
    else localStorage.removeItem(storageKey(userId));
  } catch {}
};

const toTime = (value) => {
  const time = value ? new Date(value).getTime() : NaN;
  return Number.isFinite(time) ? time : null;
};

// Статус заявки текущего пользователя:
// "none" | "pending" | "approved" | "rejected" | "loading" | "error"
export function useDealerStatus({ enabled = true, userId } = {}) {
  const query = useDealerApplication({ enabled });
  const [now] = useState(() => Date.now());
  const data = query.data;
  const memory = enabled ? readDealerMemory(userId) : null;

  let state = getApplicationState(data);
  // Только что отправили, а бэк ещё не отдаёт заявку — считаем, что она ждёт
  const justSent =
    !!memory?.sentAt && now - (toTime(memory.sentAt) ?? 0) < JUST_SENT_MS;
  const deletedByAdmin =
    !state && query.isSuccess && !!memory?.sentAt && !justSent;
  if (deletedByAdmin) state = "rejected";
  else if (!state && query.isSuccess && justSent) state = "pending";
  if (!state) state = "none";
  if (query.isLoading) state = "loading";
  else if (query.isError) state = "error";

  const rejectedAt =
    state === "rejected"
      ? (toTime(data?.decided_at) ?? toTime(memory?.rejectedSeenAt) ?? now)
      : null;
  const reapplyAt = rejectedAt ? rejectedAt + REAPPLY_COOLDOWN_MS : null;

  useEffect(() => {
    if (!enabled || query.isLoading || query.isError) return;
    const saved = readDealerMemory(userId);
    if (state === "approved") {
      if (saved) writeDealerMemory(userId, null);
    } else if (state === "pending" && !saved?.sentAt) {
      writeDealerMemory(userId, {
        sentAt: data?.created_at || new Date().toISOString(),
      });
    } else if (state === "rejected" && saved?.sentAt && !saved.rejectedSeenAt) {
      writeDealerMemory(userId, {
        ...saved,
        rejectedSeenAt: data?.decided_at || new Date().toISOString(),
      });
    }
  }, [enabled, userId, state, data, query.isLoading, query.isError]);

  return {
    state,
    data: data || null,
    deletedByAdmin,
    sentAt: data?.created_at || memory?.sentAt || null,
    reviewDeadline: data?.review_deadline || null,
    reapplyAt,
    canReapply: !reapplyAt || now >= reapplyAt,
    refetch: query.refetch,
  };
}
