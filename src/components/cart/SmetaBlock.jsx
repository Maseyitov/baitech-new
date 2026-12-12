"use client";
import { useState } from "react";
import { Printer, Download, FileSpreadsheet } from "lucide-react";
import { useTranslation } from "react-i18next";
import styles from "./Cart.module.scss";
import {
  smetaTotals,
  printSmeta,
  downloadSmetaPdf,
  downloadSmetaExcel,
} from "@/lib/cart/smeta";
import { siteAlert } from "@/components/ui/dialog/siteDialog";
import { formatUnit } from "@/lib/cart/api/guestOrder";

// Блок «Смета»: таблица, поле «Заказчик», кнопки Печать / Excel / PDF.
// Используется в корзине и на странице «Сохранённые сметы».
export default function SmetaBlock({
  rows: rawRows,
  title,
  subtitle,
  date,
  grandTotal,
  customerName = "",
  onCustomerChange,
  fileTitle,
  className = "",
  children,
}) {
  const { t } = useTranslation();
  const [busy, setBusy] = useState("");
  // Старые сохранённые сметы могли сохранить код единицы («m») — показываем «м»
  const rows = rawRows.map((r) => ({ ...r, unit: formatUnit(r.unit) }));
  const currency = t("cartItem.currency");
  const ballLabel = t("ball");
  const { money, bonus } = smetaTotals(rows);
  const total = grandTotal ?? money;
  const opts = {
    rows,
    t,
    customerName,
    date,
    grandTotal: total,
    title: fileTitle,
  };

  const run = (kind, fn) => async () => {
    if (busy) return;
    setBusy(kind);
    try {
      await fn(opts);
    } catch (err) {
      console.error("Не удалось создать файл сметы:", err);
      siteAlert(
        kind === "pdf"
          ? t("cart.smeta.pdfError", {
              defaultValue:
                "Не удалось скачать PDF. Попробуйте «Печать» → «Сохранить как PDF».",
            })
          : t("cart.smeta.excelError", {
              defaultValue: "Не удалось скачать Excel. Попробуйте ещё раз.",
            }),
      );
    } finally {
      setBusy("");
    }
  };

  return (
    <section className={`${styles.smeta} ${className}`}>
      <div className={styles.smetaHeader}>
        <div>
          <h3 className={styles.smetaTitle}>
            {title ||
              t("cart.smeta.docTitle", {
                defaultValue: "Смета на поставку и установку оборудования",
              })}
          </h3>
          {subtitle && <p className={styles.smetaSubtitle}>{subtitle}</p>}
        </div>
        <div className={styles.smetaActions}>
          {onCustomerChange && (
            <label className={styles.customerField}>
              <span>{t("cart.smeta.customer", { defaultValue: "Заказчик" })}</span>
              <input
                value={customerName}
                onChange={(e) => onCustomerChange(e.target.value)}
                placeholder={t("cart.smeta.customerPlaceholder", {
                  defaultValue: "ФИО или название организации",
                })}
              />
            </label>
          )}
          <div className={styles.smetaButtons}>
            <button
              type="button"
              className={styles.btnOutline}
              onClick={() => printSmeta(opts)}
            >
              <Printer size={16} />
              {t("cart.smeta.printOnly", { defaultValue: "Печать" })}
            </button>
            <button
              type="button"
              className={`${styles.btnOutline} ${styles.btnExcel}`}
              onClick={run("excel", downloadSmetaExcel)}
              disabled={busy === "excel"}
            >
              <FileSpreadsheet size={16} />
              {t("cart.smeta.downloadExcel", { defaultValue: "Скачать Excel" })}
            </button>
            <button
              type="button"
              className={styles.btnPrimary}
              onClick={run("pdf", downloadSmetaPdf)}
              disabled={busy === "pdf"}
            >
              <Download size={16} />
              {busy === "pdf"
                ? t("cart.smeta.pdfLoading", { defaultValue: "Создаём PDF…" })
                : t("cart.smeta.downloadPdf", { defaultValue: "Скачать PDF" })}
            </button>
          </div>
        </div>
      </div>

      <div className={styles.smetaTableWrap}>
        <table className={styles.smetaTable}>
          <thead>
            <tr>
              <th className={styles.center}>
                {t("cart.smeta.number", { defaultValue: "№ П/П" })}
              </th>
              <th>
                {t("cart.smeta.equipment", {
                  defaultValue: "Наименование оборудования",
                })}
              </th>
              <th className={styles.center}>{t("cartItem.article")}</th>
              <th className={styles.center}>
                {t("cart.smeta.unit", { defaultValue: "Ед.изм" })}
              </th>
              <th className={styles.center}>
                {t("cart.smeta.quantity", { defaultValue: "Кол-во" })}
              </th>
              <th className={styles.right}>
                {t("cart.smeta.price", { defaultValue: "Цена" })}
              </th>
              <th className={styles.right}>
                {t("cart.smeta.sum", { defaultValue: "Сумма" })}
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={r.id ?? `${r.productId}-${i}`}>
                <td className={`${styles.center} ${styles.cellNum}`}>{i + 1}</td>
                <td className={styles.cellName}>{r.name}</td>
                <td className={styles.center} data-label={t("cartItem.article")}>
                  {r.article || "—"}
                </td>
                <td
                  className={styles.center}
                  data-label={t("cart.smeta.unit", { defaultValue: "Ед.изм" })}
                >
                  {r.unit || t("checkoutModal.form.pcs")}
                </td>
                <td
                  className={styles.center}
                  data-label={t("cart.smeta.quantity", { defaultValue: "Кол-во" })}
                >
                  {r.quantity}
                </td>
                <td
                  className={styles.right}
                  data-label={t("cart.smeta.price", { defaultValue: "Цена" })}
                >
                  {r.isNoPrice
                    ? "—"
                    : `${Number(r.price).toLocaleString("ru-RU")} ${r.isBonusOnly ? ballLabel : currency}`}
                </td>
                <td
                  className={`${styles.right} ${styles.cellSum}`}
                  data-label={t("cart.smeta.sum", { defaultValue: "Сумма" })}
                >
                  {r.isNoPrice
                    ? t("card.contactForPrice")
                    : `${Number(r.sum).toLocaleString("ru-RU")} ${r.isBonusOnly ? ballLabel : currency}`}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className={styles.smetaFooter}>
        <span>
          {t("cart.smeta.totalPositions", { defaultValue: "Всего позиций" })}:{" "}
          {rows.length}
        </span>
        <span className={styles.smetaTotal}>
          {t("cart.smeta.grandTotal", {
            defaultValue: "Итого стоимость по смете",
          })}
          : {Number(total).toLocaleString("ru-RU")} {currency}
        </span>
        {bonus > 0 && (
          <span className={styles.smetaBonus}>
            {t("cart.smeta.bonusTotal", { defaultValue: "За баллы" })}:{" "}
            {bonus.toLocaleString("ru-RU")} {ballLabel}
          </span>
        )}
      </div>
      {children}
    </section>
  );
}
