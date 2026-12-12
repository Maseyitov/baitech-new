"use client";
import { useState } from "react";
import Link from "next/link";
import { useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import {
  FolderOpen,
  ChevronDown,
  ShoppingCart,
  Trash2,
  CalendarDays,
  ArrowLeft,
  Search,
} from "lucide-react";
import styles from "./Saved.module.scss";
import SmetaBlock from "../SmetaBlock";
import PageBreadcrumbs from "@/components/ui/pageBreadcrumbs/PageBreadcrumbs";
import { useSavedEstimates, removeEstimate } from "@/lib/cart/savedEstimates";
import { smetaTotals } from "@/lib/cart/smeta";
import { cart } from "@/lib/cart/api/api";
import { useCart } from "@/lib/cart/hooks/hooks";
import { siteConfirm } from "@/components/ui/dialog/siteDialog";

const formatDate = (iso, locale) => {
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return "";
  return d.toLocaleString(locale, {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

function EstimateCard({ entry, index }) {
  const { t, i18n } = useTranslation();
  const queryClient = useQueryClient();
  const { data: cartItems = [] } = useCart();
  const [open, setOpen] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  const locale = i18n.language === "en" ? "en-GB" : "ru-RU";
  const currency = t("cartItem.currency");
  const { money } = smetaTotals(entry.rows);
  const isGoods = entry.kind === "goods";
  const dateText = formatDate(entry.createdAt, locale);
  const smetaDate = new Date(entry.createdAt).toLocaleDateString("ru-RU");
  const canAddToCart = entry.rows.some((r) => r.productId);

  // Вернуть товары в корзину: количество — как в сохранённой смете
  const handleToCart = async () => {
    if (busy) return;
    setBusy(true);
    setMessage("");
    let added = 0;
    try {
      for (const row of entry.rows) {
        if (!row.productId || !(row.quantity > 0)) continue;
        const inCart = cartItems.find(
          (it) => (it.product?.id ?? it.product_id) === row.productId,
        );
        if (inCart) await cart.updateCartItem(inCart.id, row.quantity);
        else await cart.createCartItem(row.productId, row.quantity);
        added += 1;
      }
      setMessage(
        t("savedEstimates.addedToCart", {
          count: added,
          defaultValue: "Добавлено в корзину: {{count}}",
        }),
      );
    } catch (err) {
      console.error("Не удалось добавить в корзину:", err);
      setMessage(
        t("savedEstimates.addError", {
          defaultValue:
            "Не все товары удалось добавить — возможно, их уже нет в продаже.",
        }),
      );
    } finally {
      queryClient.invalidateQueries({ queryKey: ["cart"] });
      setBusy(false);
    }
  };

  const handleDelete = async () => {
    const ok = await siteConfirm({
      text: t("savedEstimates.deleteConfirm", {
        title: entry.title,
        defaultValue: "Удалить «{{title}}»?",
      }),
      okText: t("dialog.delete", { defaultValue: "Удалить" }),
      danger: true,
    });
    if (ok) removeEstimate(entry.id);
  };

  return (
    <article
      className={styles.card}
      style={{ animationDelay: `${0.15 + Math.min(index, 8) * 0.09}s` }}
    >
      <div className={styles.cardHead}>
        <div className={styles.cardInfo}>
          <h3>{entry.title}</h3>
          <div className={styles.meta}>
            <span className={`${styles.badge} ${isGoods ? styles.badgeGoods : ""}`}>
              {isGoods
                ? t("savedEstimates.kindGoods", { defaultValue: "Товары" })
                : t("savedEstimates.kindSmeta", { defaultValue: "Смета" })}
            </span>
            <span>
              <CalendarDays size={14} />
              {dateText}
            </span>
            <span>
              {t("savedEstimates.positions", { defaultValue: "Позиций" })}:{" "}
              <b>{entry.rows.length}</b>
            </span>
            <span>
              {t("savedEstimates.total", { defaultValue: "Сумма" })}:{" "}
              <b>
                {money.toLocaleString("ru-RU")} {currency}
              </b>
            </span>
          </div>
        </div>
        <div className={styles.cardActions}>
          <button
            type="button"
            className={styles.action}
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
          >
            {open
              ? t("savedEstimates.hide", { defaultValue: "Скрыть" })
              : t("savedEstimates.show", { defaultValue: "Открыть" })}
            <ChevronDown
              size={16}
              className={`${styles.chevron} ${open ? styles.chevronOpen : ""}`}
            />
          </button>
          {canAddToCart && (
            <button
              type="button"
              className={`${styles.action} ${styles.actionGreen}`}
              onClick={handleToCart}
              disabled={busy}
            >
              <ShoppingCart size={16} />
              {t("savedEstimates.toCart", { defaultValue: "В корзину" })}
            </button>
          )}
          <button
            type="button"
            className={`${styles.action} ${styles.actionDanger}`}
            onClick={handleDelete}
            aria-label={t("savedEstimates.delete", { defaultValue: "Удалить" })}
            title={t("savedEstimates.delete", { defaultValue: "Удалить" })}
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>
      {message && (
        <p className={styles.toast} role="status">
          {message}
        </p>
      )}
      {open && (
        <SmetaBlock
          className={styles.cardSmeta}
          rows={entry.rows}
          date={smetaDate}
          customerName={entry.customerName}
          fileTitle={entry.title}
        />
      )}
    </article>
  );
}

export default function SavedEstimates() {
  const { t } = useTranslation();
  const list = useSavedEstimates();

  const breadcrumbs = [
    { label: t("aboutCompany.breadcrumbs.home"), path: "/" },
    { label: t("cart.card"), path: "/korzina" },
    { label: t("savedEstimates.title", { defaultValue: "Сохранённые сметы" }) },
  ];

  return (
    <div className={`${styles.page} container`}>
      <PageBreadcrumbs items={breadcrumbs} />
      <div className={styles.head}>
        <h1>
          {t("savedEstimates.title", { defaultValue: "Сохранённые сметы" })}
          {list.length > 0 && <span className={styles.count}>{list.length}</span>}
        </h1>
        <p>
          {t("savedEstimates.pageLead", {
            defaultValue:
              "Сметы и списки товаров, которые вы сохранили в корзине. Хранятся на этом устройстве — можно снова скачать PDF или Excel и вернуть товары в корзину.",
          })}
        </p>
      </div>

      {list.length === 0 ? (
        <div className={styles.empty}>
          <span className={styles.emptyIcon}>
            <FolderOpen size={38} strokeWidth={1.6} />
          </span>
          <h3>
            {t("savedEstimates.emptyTitle", {
              defaultValue: "Пока ничего не сохранено",
            })}
          </h3>
          <p>
            {t("savedEstimates.emptyText", {
              defaultValue:
                "В корзине отметьте товары и нажмите «Сохранить» — смета появится здесь.",
            })}
          </p>
          <Link href="/korzina" className={styles.primary}>
            <ShoppingCart size={16} />
            {t("savedEstimates.goToCart", { defaultValue: "Перейти в корзину" })}
          </Link>
        </div>
      ) : (
        <div className={styles.list}>
          {list.map((entry, i) => (
            <EstimateCard key={entry.id} entry={entry} index={i} />
          ))}
        </div>
      )}

      <div className={styles.backRow}>
        <Link href="/korzina" className={styles.action}>
          <ArrowLeft size={16} />
          {t("savedEstimates.back", { defaultValue: "Вернуться в корзину" })}
        </Link>
        <Link href="/find-order" className={styles.action}>
          <Search size={16} />
          {t("cart.findOrder", { defaultValue: "Найти мой заказ" })}
        </Link>
      </div>
    </div>
  );
}
