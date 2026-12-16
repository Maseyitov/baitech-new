"use client";
import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Eye, EyeOff, Lock, Star } from "lucide-react";
import { RECO_HIDDEN, RECO_NORMAL, RECO_TOP, recoApi } from "@/lib/reco/api";
import {
  modeOfProduct,
  useIsSuperadmin,
  useRecoActions,
  useRecoMode,
} from "@/lib/reco/hooks";
import styles from "./RecoButtons.module.scss";

const stop = (event) => {
  event.preventDefault();
  event.stopPropagation();
};

// Режим товара на странице товара: публичный ответ не говорит, скрыт ли он,
// поэтому суперадмину уточняем у админского списка
const useDetailMode = (product, enabled) => {
  const id = product?.id;
  const { data } = useQuery({
    queryKey: ["reco", "item", id],
    queryFn: async () => {
      const res = await recoApi.list({ mode: "all", q: String(id), pageSize: 200 });
      const rows = Array.isArray(res?.results) ? res.results : [];
      return rows.find((row) => String(row.id) === String(id)) || null;
    },
    enabled: enabled && id != null,
    staleTime: 60 * 1000,
    retry: false,
  });
  return data?.mode ?? modeOfProduct(product);
};

function useRecoState(product, variant) {
  const { isSuperadmin } = useIsSuperadmin();
  const detailMode = useDetailMode(product, isSuperadmin && variant === "panel");
  const fallback = variant === "panel" ? detailMode : modeOfProduct(product);
  const mode = useRecoMode(product?.id, fallback);
  return { isSuperadmin, mode };
}

// Скрыт ли товар (для затемнения карточки и плашки на странице товара)
export function useRecoHidden(product, variant = "card") {
  const { isSuperadmin, mode } = useRecoState(product, variant);
  return isSuperadmin && mode === RECO_HIDDEN;
}

/**
 * ★ и «Скрыть с сайта» — только для суперадмина.
 * variant: "card" (под глазком в плитке), "row" (угол фото в списке),
 *          "panel" (строка на странице товара)
 */
export default function RecoButtons({ product, variant = "card" }) {
  const { t } = useTranslation();
  const { isSuperadmin, mode } = useRecoState(product, variant);
  const { setMode } = useRecoActions();
  const [busy, setBusy] = useState(false);
  const [pop, setPop] = useState(0);

  if (!isSuperadmin || product?.id == null) return null;

  const isTop = mode === RECO_TOP;
  const isHidden = mode === RECO_HIDDEN;

  const run = async (next) => {
    if (busy) return;
    setBusy(true);
    const ok = await setMode(product.id, next, mode);
    if (ok && next === RECO_TOP) setPop((n) => n + 1);
    setBusy(false);
  };

  // Не disabled: клик по выключенной кнопке иначе уходит в ссылку карточки
  const onStar = (event) => {
    stop(event);
    if (isHidden) return;
    run(isTop ? RECO_NORMAL : RECO_TOP);
  };
  const onHide = (event) => {
    stop(event);
    run(isHidden ? RECO_NORMAL : RECO_HIDDEN);
  };

  const starLabel = isTop
    ? t("reco.inReco", { defaultValue: "В рекомендациях" })
    : t("reco.recommend", { defaultValue: "Рекомендовать" });
  const hideLabel = isHidden
    ? t("reco.unhide", { defaultValue: "Вернуть на сайт" })
    : t("reco.hideFromSite", { defaultValue: "Скрыть с сайта" });
  const starTitle = isTop
    ? t("reco.removeStar", { defaultValue: "Убрать из рекомендаций" })
    : t("reco.addStar", { defaultValue: "Добавить в рекомендации" });

  const starIcon = (
    <Star
      key={pop}
      size={variant === "panel" ? 17 : 18}
      fill={isTop ? "currentColor" : "none"}
      className={pop ? styles.pop : undefined}
    />
  );
  const hideIcon = isHidden ? (
    <Eye size={variant === "panel" ? 17 : 18} />
  ) : (
    <EyeOff size={variant === "panel" ? 17 : 18} />
  );

  if (variant === "panel") {
    return (
      <div className={styles.panel} title={t("reco.onlySuperadmin", { defaultValue: "Только для суперадмина" })}>
        <span className={styles.lock} aria-hidden="true">
          <Lock size={14} />
        </span>
        <button
          type="button"
          className={`${styles.pbtn} ${isTop ? styles.pbtnTop : ""}`}
          onClick={onStar}
          aria-disabled={busy || isHidden}
          aria-pressed={isTop}
          title={starTitle}
        >
          {starIcon}
          <span>{starLabel}</span>
        </button>
        <button
          type="button"
          className={`${styles.pbtn} ${isHidden ? styles.pbtnBack : styles.pbtnHide}`}
          onClick={onHide}
          aria-disabled={busy}
        >
          {hideIcon}
          <span>{hideLabel}</span>
        </button>
      </div>
    );
  }

  return (
    <span
      className={`${styles.stack} ${variant === "row" ? styles.stackRow : styles.stackCard}`}
    >
      <button
        type="button"
        className={`${styles.ibtn} ${isTop ? styles.ibtnTop : ""}`}
        onClick={onStar}
        aria-disabled={busy || isHidden}
        aria-pressed={isTop}
        aria-label={starTitle}
        title={starTitle}
      >
        {starIcon}
      </button>
      <button
        type="button"
        className={`${styles.ibtn} ${isHidden ? styles.ibtnBack : styles.ibtnHide}`}
        onClick={onHide}
        aria-disabled={busy}
        aria-label={hideLabel}
        data-tip={hideLabel}
      >
        {hideIcon}
      </button>
    </span>
  );
}

// Красная плашка над товаром, если он скрыт (видит только суперадмин)
export function RecoHiddenBanner({ product }) {
  const { t } = useTranslation();
  const hidden = useRecoHidden(product, "panel");
  if (!hidden) return null;
  return (
    <div className={styles.banner} role="status">
      <EyeOff size={20} />
      <span>
        <b>{t("reco.hiddenBannerTitle", { defaultValue: "Товар скрыт с сайта" })}</b>{" "}
        {t("reco.hiddenBannerText", {
          defaultValue: "— его видите только вы. Покупатели не найдут его в каталоге и поиске.",
        })}
      </span>
    </div>
  );
}
