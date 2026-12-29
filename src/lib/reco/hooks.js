"use client";
import { useCallback, useSyncExternalStore } from "react";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { toast } from "react-hot-toast";
import { useTranslation } from "react-i18next";
import { getAccessToken, getAccountKey } from "@/lib/api/session";
import { siteConfirm } from "@/components/ui/dialog/siteDialog";
import { RECO_HIDDEN, RECO_NORMAL, RECO_TOP, recoApi } from "./api";

// --- Токен входа: меняется при входе/выходе (событие authChange) ---
const subscribeAuth = (cb) => {
  window.addEventListener("authChange", cb);
  window.addEventListener("storage", cb);
  return () => {
    window.removeEventListener("authChange", cb);
    window.removeEventListener("storage", cb);
  };
};
const getTokenSnapshot = () => getAccessToken() || "";
const getServerToken = () => "";

// Кнопки ★ / «Скрыть» видит только суперадмин. Проверяем у бэка:
// stats отдаёт 200 только ему, остальным 401/403
export const useIsSuperadmin = () => {
  const token = useSyncExternalStore(
    subscribeAuth,
    getTokenSnapshot,
    getServerToken,
  );
  const { data, isLoading } = useQuery({
    queryKey: ["reco", "stats", getAccountKey(token)],
    queryFn: recoApi.stats,
    enabled: !!token,
    retry: false,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });
  return {
    isSuperadmin: !!token && !!data,
    isChecking: !!token && isLoading,
    stats: data,
  };
};

// --- Режим товара, изменённый на этой странице (до перезагрузки списков) ---
const overrides = new Map();
const listeners = new Set();
const emit = () => listeners.forEach((cb) => cb());
const subscribeOverrides = (cb) => {
  listeners.add(cb);
  return () => listeners.delete(cb);
};
let version = 0;
const getVersion = () => version;
const setOverride = (id, mode) => {
  if (mode === undefined) overrides.delete(String(id));
  else overrides.set(String(id), mode);
  version += 1;
  emit();
};

// Текущий режим товара: что поменял админ на сайте, иначе что пришло с бэка
export const useRecoMode = (id, fallback) => {
  useSyncExternalStore(subscribeOverrides, getVersion, getVersion);
  const key = String(id);
  if (overrides.has(key)) return overrides.get(key);
  return fallback;
};

// Для списков: режим любого товара с учётом изменений на странице
export const useRecoModeOf = () => {
  useSyncExternalStore(subscribeOverrides, getVersion, getVersion);
  return (id, fallback) => {
    const key = String(id);
    return overrides.has(key) ? overrides.get(key) : fallback;
  };
};

export const modeOfProduct = (product) =>
  product?.mode !== undefined && product?.mode !== null
    ? product.mode
    : product?.is_recommended
      ? RECO_TOP
      : RECO_NORMAL;

// Смена режима одного или нескольких товаров с подтверждением скрытия
export const useRecoActions = () => {
  const { t } = useTranslation();
  const queryClient = useQueryClient();

  const refresh = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: ["reco"] });
    queryClient.invalidateQueries({ queryKey: ["products", "recommended"] });
  }, [queryClient]);

  const confirmHide = useCallback(
    (count = 1) =>
      siteConfirm({
        title: t("reco.hideTitle", { defaultValue: "Скрыть с сайта?" }),
        text:
          count > 1
            ? t("reco.hideManyText", {
                count,
                defaultValue:
                  "Товары ({{count}}) пропадут из каталога, с главной и из поиска. Найти их можно будет только по точному артикулу.",
              })
            : t("reco.hideText", {
                defaultValue:
                  "Товар пропадёт из каталога, с главной и из поиска. Найти его можно будет только по точному артикулу.",
              }),
        okText: t("reco.hide", { defaultValue: "Скрыть" }),
        danger: true,
      }),
    [t],
  );

  const messageFor = useCallback(
    (mode, count = 1) => {
      if (mode === RECO_TOP)
        return count > 1
          ? t("reco.toastTopMany", { count, defaultValue: "★ Добавлено в рекомендации: {{count}}" })
          : t("reco.toastTop", { defaultValue: "★ Добавлено в рекомендации" });
      if (mode === RECO_HIDDEN)
        return count > 1
          ? t("reco.toastHiddenMany", { count, defaultValue: "Скрыто с сайта: {{count}}" })
          : t("reco.toastHidden", { defaultValue: "Товар скрыт с сайта" });
      return count > 1
        ? t("reco.toastNormalMany", { count, defaultValue: "Готово: {{count}}" })
        : t("reco.toastNormal", { defaultValue: "Готово" });
    },
    [t],
  );

  // Возвращает true, если режим сменился
  const setMode = useCallback(
    async (id, mode, prevMode) => {
      if (mode === RECO_HIDDEN && !(await confirmHide(1))) return false;
      setOverride(id, mode);
      try {
        await recoApi.setMode(id, mode);
        toast.success(messageFor(mode));
        refresh();
        return true;
      } catch {
        setOverride(id, prevMode);
        toast.error(t("reco.error", { defaultValue: "Не удалось сохранить. Попробуйте ещё раз" }));
        return false;
      }
    },
    [confirmHide, messageFor, refresh, t],
  );

  const setMany = useCallback(
    async (ids, mode) => {
      if (!ids.length) return false;
      if (mode === RECO_HIDDEN && !(await confirmHide(ids.length))) return false;
      try {
        await recoApi.setMany(ids, mode);
        ids.forEach((id) => setOverride(id, mode));
        toast.success(messageFor(mode, ids.length));
        refresh();
        return true;
      } catch {
        toast.error(t("reco.error", { defaultValue: "Не удалось сохранить. Попробуйте ещё раз" }));
        return false;
      }
    },
    [confirmHide, messageFor, refresh, t],
  );

  return { setMode, setMany };
};
