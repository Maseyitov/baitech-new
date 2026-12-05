"use client";
import styles from "./Cart.module.scss";
import {
  ShoppingCart,
  Printer,
  Download,
  Trash2,
  ClipboardCheck,
  Receipt,
  ShieldCheck,
  Search,
  ArrowRight,
} from "lucide-react";
import CartItem from "./cart-item/CartItem";
import Link from "next/link";
import { useCartSummary, useClearCart } from "@/lib/cart/hooks/hooks";
import { useTranslation } from "react-i18next";
import { useState, useEffect, useMemo } from "react";
import CheckoutModal from "./CheckoutModal.jsx";
import PageBreadcrumbs from "@/components/ui/pageBreadcrumbs/PageBreadcrumbs";
import { useMyProfile } from "@/lib/auth/hooks/hooks";
import { useSearchProductsPool } from "@/lib/products/hooks/useSearchProductsPool";
import {
  getAccessToken,
  getCustomerFromProfile,
  getUnit,
} from "@/lib/cart/api/guestOrder";

const toNumber = (v) => {
  const n = Number(v);
  return Number.isFinite(n) ? n : 0;
};

const escapeHtml = (value) =>
  String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

// Строка сметы: цена, сумма, за деньги или за баллы
const buildRow = (item, articles = {}) => {
  const product = item.product || {};
  const price = toNumber(product.price ?? item.price);
  const quantity = toNumber(item.quantity);
  const bonusPrice = toNumber(product.bonus_price);
  const hasPrice = price > 0;
  // За баллы — только если цены нет, а баллы указаны
  const isBonusOnly = !hasPrice && bonusPrice > 0;
  // Нет ни цены, ни баллов — цена по запросу
  const isNoPrice = !hasPrice && !isBonusOnly;
  return {
    id: item.id,
    name: product.name || "-",
    article: product.article || item.article || articles[product.id] || "",
    unit: getUnit(product, item),
    quantity,
    isBonusOnly,
    isNoPrice,
    price: isBonusOnly ? bonusPrice : price,
    sum: isNoPrice
      ? 0
      : isBonusOnly
        ? bonusPrice * quantity
        : toNumber(item.total_price ?? price * quantity),
  };
};

// Сколько пустых строк в разделе «Услуги» (заполняются вручную)
const SERVICE_ROWS = 6;

export default function Cart() {
  const { t } = useTranslation();
  const { data: summary, isLoading } = useCartSummary();
  const items = summary?.items ?? [];
  const { mutate: clearCart, isPending } = useClearCart();
  const [showCheckout, setShowCheckout] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  // Имя заказчика для сметы: у вошедшего — из профиля, гость вводит сам
  const [isAuth, setIsAuth] = useState(false);
  const [customerName, setCustomerName] = useState("");
  useEffect(() => {
    setIsAuth(!!getAccessToken());
  }, []);
  const { data: profile } = useMyProfile({ enabled: isAuth });
  useEffect(() => {
    if (!isAuth) return;
    const { name } = getCustomerFromProfile(profile);
    if (name) setCustomerName((prev) => prev || name);
  }, [isAuth, profile]);
  const isEmpty = items.length === 0;

  // Артикул теперь приходит в корзине. Список товаров поиска — запасной вариант
  // для старых ответов (данные из кэша шапки, лишних запросов нет).
  const { data: searchPool = [] } = useSearchProductsPool();
  const articles = useMemo(() => {
    const map = {};
    searchPool.forEach((p) => {
      if (p?.id != null && p.article) map[p.id] = p.article;
    });
    return map;
  }, [searchPool]);

  const handleToggle = (id, checked) => {
    setSelectedIds((prev) =>
      checked ? [...prev, id] : prev.filter((i) => i !== id),
    );
  };

  const selectedItems = items.filter((item) => selectedIds.includes(item.id));
  const allSelected = !isEmpty && selectedItems.length === items.length;

  const handleSelectAll = (checked) => {
    setSelectedIds(checked ? items.map((i) => i.id) : []);
  };

  const handleClear = () => {
    const ok = window.confirm(
      t("cart.clearConfirm", {
        defaultValue: "Удалить все товары из корзины?",
      }),
    );
    if (ok) {
      clearCart();
      setSelectedIds([]);
    }
  };

  const rows = items.map((item) => buildRow(item, articles));
  const moneyTotal = rows
    .filter((r) => !r.isBonusOnly && !r.isNoPrice)
    .reduce((s, r) => s + r.sum, 0);
  const bonusTotal = rows
    .filter((r) => r.isBonusOnly)
    .reduce((s, r) => s + r.sum, 0);
  // Итог берём с бэка, если он есть
  const grandTotal =
    summary?.total_price != null ? toNumber(summary.total_price) : moneyTotal;
  const totalQuantity =
    summary?.total_quantity ?? rows.reduce((s, r) => s + r.quantity, 0);

  const selectedRows = selectedItems.map((item) => buildRow(item, articles));
  const selectedMoney = selectedRows
    .filter((r) => !r.isBonusOnly && !r.isNoPrice)
    .reduce((s, r) => s + r.sum, 0);
  const selectedBonus = selectedRows
    .filter((r) => r.isBonusOnly)
    .reduce((s, r) => s + r.sum, 0);

  const currency = t("cartItem.currency");
  const ballLabel = t("ball");
  const today = new Date().toLocaleDateString("ru-RU");

  const breadcrumbs = [
    { label: t("aboutCompany.breadcrumbs.home"), path: "/" },
    { label: t("navbar.catalog"), path: "/catalog" },
    { label: t("cart.card") },
  ];

  // ─── Смета: общий HTML для печати и для PDF ───
  // Сверху пусто (место под фирменный бланк), внизу — подпись, что смета
  // сделана на сайте. Все стили внутри .smeta-doc, чтобы не задеть сайт.
  const buildSmeta = () => {
    const unit = t("checkoutModal.form.pcs");
    // Числа как в Excel-образце: без пробелов (5270, 21080)
    const fmt = (n) => String(Math.round(Number(n || 0) * 100) / 100);
    const priceCell = (r, value) =>
      r.isNoPrice
        ? "—"
        : `${fmt(value)}${r.isBonusOnly ? ` ${escapeHtml(ballLabel)}` : ""}`;

    const tableRows = rows
      .map(
        (r, i) => `
        <tr>
          <td class="c">${i + 1}</td>
          <td>${escapeHtml(r.name)}</td>
          <td class="c">${escapeHtml(r.article || "—")}</td>
          <td class="c">${escapeHtml(r.unit || unit)}</td>
          <td class="c">${r.quantity}</td>
          <td class="c">${priceCell(r, r.price)}</td>
          <td class="c">${priceCell(r, r.sum)}</td>
        </tr>`,
      )
      .join("");

    // Раздел услуг — пустые строки, менеджер заполняет вручную
    const serviceRows = Array.from(
      { length: SERVICE_ROWS },
      (_, i) => `
        <tr>
          <td class="c">${i + 1}</td>
          <td>&nbsp;</td>
          <td></td>
          <td class="c">${escapeHtml(unit)}</td>
          <td></td><td></td><td></td>
        </tr>`,
    ).join("");

    const docTitle = t("cart.smeta.docTitle", {
      defaultValue: "Смета на поставку и установку оборудования",
    });
    const siteNote = t("cart.smeta.siteNote", {
      defaultValue: "Смета сформирована с помощью сайта БайТех — baitech.kg",
    });

    // Водяной знак: 5 крупных надписей по диагонали на весь лист
    const watermark = Array.from(
      { length: 5 },
      () => "<span>baitech.kg · БайТех</span>",
    ).join("");

    const css = `
      .smeta-doc, .smeta-doc * { box-sizing: border-box; -webkit-print-color-adjust: exact; print-color-adjust: exact; }
      .smeta-doc { position: relative; font-family: Calibri, Carlito, Arial, sans-serif; color: #000; font-size: 14px; background: #fff; width: 100%; }
      .smeta-doc > *:not(.wm-wrap) { position: relative; z-index: 1; }
      /* Сверху пусто (место под бланк), дата — слева, прямо над таблицей */
      .smeta-doc .top-space { height: 30mm; display: flex; align-items: flex-end; padding-bottom: 8px; }
      .smeta-doc .date { font-weight: bold; font-family: 'Times New Roman', serif; font-size: 16px; }
      /* Водяной знак: 5 крупных «baitech.kg · БайТех» по диагонали на весь лист */
      .smeta-doc .wm-wrap { position: absolute; inset: 0; overflow: hidden; z-index: 0; pointer-events: none; }
      .smeta-doc .wm { position: absolute; inset: 0; display: flex; flex-direction: column; align-items: center; justify-content: space-evenly; font-family: Arial, sans-serif; font-size: 46px; font-weight: 700; letter-spacing: 2px; color: rgba(14, 46, 91, 0.08); white-space: nowrap; }
      .smeta-doc .wm span { display: block; transform: rotate(-30deg); }
      .smeta-doc table { width: 100%; border-collapse: collapse; }
      .smeta-doc td, .smeta-doc th { border: 1px solid #000; padding: 4px 6px; vertical-align: middle; font-weight: normal; }
      .smeta-doc .blue { background: #b4c6e7; }
      .smeta-doc .title td { text-align: center; font-weight: bold; font-size: 18px; padding: 5px; }
      .smeta-doc .cols th { font-weight: bold; text-align: left; font-size: 14px; white-space: nowrap; }
      .smeta-doc .cols th.c { text-align: center; }
      .smeta-doc .scols th { font-weight: bold; text-align: center; font-family: 'Times New Roman', serif; font-size: 15px; white-space: nowrap; }
      .smeta-doc .c { text-align: center; }
      .smeta-doc .sum td { font-weight: bold; text-align: right; font-family: 'Times New Roman', serif; font-size: 15px; }
      .smeta-doc .sum td.v { text-align: center; font-size: 17px; }
      .smeta-doc .note { margin-top: 8px; font-size: 13px; color: #444; }
      .smeta-doc .sign { margin-top: 40px; display: flex; justify-content: flex-start; align-items: flex-end; font-weight: bold; font-family: 'Times New Roman', serif; font-size: 16px; }
      .smeta-doc .sign .line { display: inline-block; min-width: 200px; border-bottom: 1px solid #000; margin-left: 6px; font-weight: normal; }
      .smeta-doc .site-note { margin-top: 40px; text-align: center; font-size: 12px; color: #666; }
      .smeta-doc col.n { width: 8%; } .smeta-doc col.a { width: 11%; } .smeta-doc col.u { width: 8%; }
      .smeta-doc col.q { width: 8%; } .smeta-doc col.p { width: 10%; } .smeta-doc col.s { width: 10%; }
    `;

    const body = `
      <div class="smeta-doc">
        <div class="wm-wrap"><div class="wm">${watermark}</div></div>
        <div class="top-space">
          <span class="date">${escapeHtml(t("cart.smeta.date", { defaultValue: "Дата" }))}: ${escapeHtml(today)} г.</span>
        </div>
        <table>
          <colgroup><col class="n"/><col/><col class="a"/><col class="u"/><col class="q"/><col class="p"/><col class="s"/></colgroup>
          <tr class="title blue"><td colspan="7">${escapeHtml(docTitle)}</td></tr>
          <tr class="cols blue">
            <th>${escapeHtml(t("cart.smeta.number", { defaultValue: "№ П/П" }))}</th>
            <th>${escapeHtml(t("cart.smeta.equipment", { defaultValue: "Наименование оборудования" }))}</th>
            <th class="c">${escapeHtml(t("cartItem.article"))}</th>
            <th>${escapeHtml(t("cart.smeta.unit", { defaultValue: "Ед.изм" }))}</th>
            <th class="c">${escapeHtml(t("cart.smeta.quantity", { defaultValue: "Кол-во" }))}</th>
            <th class="c">${escapeHtml(t("cart.smeta.price", { defaultValue: "Цена" }))}</th>
            <th class="c">${escapeHtml(t("cart.smeta.sum", { defaultValue: "Сумма" }))}</th>
          </tr>
          ${tableRows}
          <tr class="sum"><td colspan="6">${escapeHtml(t("cart.smeta.materialsTotal", { defaultValue: "Итого стоимость материалов" }))}:</td><td class="v">${fmt(moneyTotal)}</td></tr>
          <tr class="scols blue">
            <th>${escapeHtml(t("cart.smeta.number", { defaultValue: "№ П/П" }))}</th>
            <th>${escapeHtml(t("cart.smeta.service", { defaultValue: "Наименование услуги" }))}</th>
            <th></th>
            <th>${escapeHtml(t("cart.smeta.unit", { defaultValue: "Ед.изм" }))}</th>
            <th>${escapeHtml(t("cart.smeta.quantity", { defaultValue: "Кол-во" }))}</th>
            <th>${escapeHtml(t("cart.smeta.price", { defaultValue: "Цена" }))}</th>
            <th>${escapeHtml(t("cart.smeta.sum", { defaultValue: "Сумма" }))}</th>
          </tr>
          ${serviceRows}
          <tr class="sum"><td></td><td colspan="5">${escapeHtml(t("cart.smeta.servicesTotal", { defaultValue: "Итого стоимость услуг" }))}:</td><td class="v"></td></tr>
          <tr class="sum"><td colspan="6">${escapeHtml(t("cart.smeta.grandTotal", { defaultValue: "Итого стоимость по смете" }))}:</td><td class="v">${fmt(grandTotal)}</td></tr>
        </table>
        ${bonusTotal > 0 ? `<div class="note">${escapeHtml(t("cart.smeta.bonusTotal", { defaultValue: "За баллы" }))}: ${fmt(bonusTotal)} ${escapeHtml(ballLabel)}</div>` : ""}
        <div class="sign">
          <span>${escapeHtml(t("cart.smeta.customer", { defaultValue: "Заказчик" }))}:${
            customerName.trim()
              ? ` ${escapeHtml(customerName.trim())}`
              : '<span class="line">&nbsp;</span>'
          }</span>
        </div>
        <div class="site-note">${escapeHtml(siteNote)}</div>
      </div>`;

    return { css, body, docTitle };
  };

  // Печать: окно печати браузера
  const handlePrint = () => {
    const { css, body, docTitle } = buildSmeta();
    const html = `<!DOCTYPE html><html><head><meta charset="utf-8" />
      <title>${escapeHtml(docTitle)}</title>
      <style>
        /* margin: 0 — браузер не печатает свою строку с датой и адресом сверху */
        @page { size: A4; margin: 0; }
        body { margin: 0; padding: 12mm; }
        ${css}
        /* при печати подпись сайта — в самом низу листа */
        @media print {
          /* водяной знак — на весь лист (и на каждый лист, если их несколько) */
          .smeta-doc .wm-wrap { position: fixed; inset: 0; }
          /* подпись сайта — в самом низу листа */
          .smeta-doc .site-note { position: fixed; left: 0; right: 0; bottom: 5mm; margin: 0; }
        }
      </style></head><body>${body}</body></html>`;

    const iframe = document.createElement("iframe");
    Object.assign(iframe.style, {
      position: "fixed",
      right: "0",
      bottom: "0",
      width: "0",
      height: "0",
      border: "0",
    });
    document.body.appendChild(iframe);

    const doc = iframe.contentWindow.document;
    doc.open();
    doc.write(html);
    doc.close();

    setTimeout(() => {
      iframe.contentWindow.focus();
      iframe.contentWindow.print();
      setTimeout(() => iframe.remove(), 1000);
    }, 250);
  };

  // Скачать PDF: файл сразу сохраняется, без окна печати
  const [isPdfLoading, setIsPdfLoading] = useState(false);
  const handleDownloadPdf = async () => {
    if (isPdfLoading) return;
    setIsPdfLoading(true);

    const { css, body } = buildSmeta();
    // Временный блок шириной с лист A4. Стоит за страницей, его не видно
    const holder = document.createElement("div");
    Object.assign(holder.style, {
      position: "fixed",
      left: "0",
      top: "0",
      width: "210mm", // ровно лист A4 — как при печати
      padding: "0",
      background: "#fff",
      zIndex: "-9999",
      pointerEvents: "none",
    });
    // PDF = точная копия печати: лист A4, поля 12 мм, водяной знак на весь
    // лист, подпись сайта в 5 мм от нижнего края
    holder.innerHTML = `<style>${css}
      .smeta-doc { padding: 12mm; min-height: 296.5mm; }
      .smeta-doc .site-note { position: absolute; left: 0; right: 0; bottom: 5mm; margin: 0; }
      /* Линии в PDF как при печати. Программа для PDF рисует общую линию
         двух соседних ячеек дважды — поэтому каждая ячейка рисует только
         правую и нижнюю линию, а таблица — верхнюю и левую */
      .smeta-doc table { border-collapse: separate; border-spacing: 0; border-top: 1px solid #000; border-left: 1px solid #000; }
      .smeta-doc td, .smeta-doc th { border: 0; border-right: 1px solid #000; border-bottom: 1px solid #000; }
    </style>${body}`;
    document.body.appendChild(holder);

    // Tailwind делает у всех <img> display: block — из-за этого html2canvas
    // неправильно считает высоту строки и сдвигает весь текст вниз.
    // На время создания PDF возвращаем inline-block, потом убираем.
    const textFix = document.createElement("style");
    textFix.innerHTML = "img { display: inline-block !important; }";
    document.head.appendChild(textFix);

    try {
      // Библиотека грузится только по нажатию кнопки
      const html2pdf = (await import("html2pdf.js")).default;
      const fileDate = new Date().toISOString().slice(0, 10);
      await html2pdf()
        .set({
          margin: 0, // поля уже внутри листа (padding 12 мм), как при печати
          filename: `smeta-baitech-${fileDate}.pdf`,
          // Лист сохраняется картинкой: водяной знак «впечатан»,
          // его нельзя выделить, удалить или отредактировать в PDF
          image: { type: "jpeg", quality: 0.98 },
          // scale 3 — чётче текст и тонкие линии
          html2canvas: { scale: 3, useCORS: true, backgroundColor: "#ffffff" },
          jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
          pagebreak: { mode: ["css", "legacy"] },
        })
        .from(holder.querySelector(".smeta-doc"))
        .save();
    } catch (err) {
      console.error("Не удалось создать PDF:", err);
      alert(
        t("cart.smeta.pdfError", {
          defaultValue:
            "Не удалось скачать PDF. Попробуйте «Печать» → «Сохранить как PDF».",
        }),
      );
    } finally {
      textFix.remove();
      holder.remove();
      setIsPdfLoading(false);
    }
  };

  if (isLoading) return <div className="loader"></div>;

  return (
    <div className={`${styles.cartWrapper} container`}>
      <PageBreadcrumbs items={breadcrumbs} />

      <div className={styles.pageHead}>
        <h1 className={styles.title}>
          {t("cart.card")}
          <span className={styles.countBadge}>{items.length}</span>
        </h1>
        {!isEmpty && (
          <p className={styles.subtitle}>
            {t("cart.subtitle", {
              defaultValue:
                "Отметьте нужные товары галочкой и нажмите «Оформить заказ». Регистрация не нужна.",
            })}
          </p>
        )}
      </div>

      {isEmpty ? (
        <div className={styles.emptyCart}>
          <div className={styles.emptyIcon}>
            <ShoppingCart size={48} strokeWidth={1.5} />
          </div>
          <h3>{t("cart.empty.title")}</h3>
          <p>{t("cart.empty.description")}</p>

          <div className={styles.emptyActions}>
            <Link href="/catalog" className={styles.btnPrimary}>
              {t("cart.empty.goToCatalog")}
              <ArrowRight size={16} />
            </Link>
            <Link href="/find-order" className={styles.btnOutline}>
              <Search size={16} />
              {t("cart.findOrder", { defaultValue: "Найти мой заказ" })}
            </Link>
          </div>

          <div className={styles.steps}>
            <div className={styles.step} style={{ animationDelay: "150ms" }}>
              <span className={styles.stepIcon}>
                <ShoppingCart size={20} />
              </span>
              <b>
                1.{" "}
                {t("cart.steps.addTitle", { defaultValue: "Добавьте товары" })}
              </b>
              <span>
                {t("cart.steps.addText", {
                  defaultValue: "Нажмите на значок корзины в карточке товара",
                })}
              </span>
            </div>
            <div className={styles.step} style={{ animationDelay: "250ms" }}>
              <span className={styles.stepIcon}>
                <ClipboardCheck size={20} />
              </span>
              <b>
                2.{" "}
                {t("cart.steps.orderTitle", { defaultValue: "Оформите заказ" })}
              </b>
              <span>
                {t("cart.steps.orderText", {
                  defaultValue: "Без регистрации — только имя и телефон",
                })}
              </span>
            </div>
            <div className={styles.step} style={{ animationDelay: "350ms" }}>
              <span className={styles.stepIcon}>
                <Receipt size={20} />
              </span>
              <b>
                3.{" "}
                {t("cart.steps.receiptTitle", {
                  defaultValue: "Получите квитанцию",
                })}
              </b>
              <span>
                {t("cart.steps.receiptText", {
                  defaultValue: "По номеру заказа вы заберёте покупку",
                })}
              </span>
            </div>
          </div>
        </div>
      ) : (
        <>
          <div className={styles.cartContent}>
            <div className={styles.itemsCol}>
              <div className={styles.toolbar}>
                <label className={styles.selectAll}>
                  <input
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                  {t("cart.selectAll", { defaultValue: "Выбрать все" })} (
                  {items.length})
                </label>
                <button
                  type="button"
                  className={styles.clearBtn}
                  onClick={handleClear}
                  disabled={isPending}
                >
                  <Trash2 size={16} />
                  {t("cart.clearAll")}
                </button>
              </div>

              <div className={styles.itemsList}>
                {items.map((item, index) => (
                  <CartItem
                    key={item.id}
                    item={item}
                    index={index}
                    checked={selectedIds.includes(item.id)}
                    onToggle={(checked) => handleToggle(item.id, checked)}
                  />
                ))}
              </div>
            </div>

            <aside className={styles.summary}>
              {/* Инфо: заголовок + сколько в корзине / выбрано */}
              <div className={styles.summaryInfo}>
                <h3 className={styles.summaryTitle}>
                  {t("cart.summary.title", { defaultValue: "Ваш заказ" })}
                </h3>
                <div className={styles.summaryRows}>
                  <div className={styles.summaryRow}>
                    <span>
                      {t("cart.summary.inCart", { defaultValue: "В корзине" })}
                    </span>
                    <span>
                      {totalQuantity} {t("checkoutModal.form.pcs")}
                    </span>
                  </div>
                  <div className={styles.summaryRow}>
                    <span>
                      {t("cart.summary.selected", {
                        defaultValue: "Выбрано к оформлению",
                      })}
                    </span>
                    <span>{selectedItems.length}</span>
                  </div>
                </div>
              </div>

              {/* Сумма */}
              <div className={styles.summaryTotal}>
                <span>
                  {t("cart.summary.toPay", { defaultValue: "К оплате" })}
                </span>
                <strong key={selectedMoney}>
                  {selectedMoney.toLocaleString("ru-RU")} {currency}
                </strong>
                {selectedBonus > 0 && (
                  <small>
                    + {selectedBonus.toLocaleString("ru-RU")} {ballLabel}
                  </small>
                )}
              </div>

              {/* Кнопка + подсказка */}
              <div className={styles.summaryAction}>
                <button
                  className={`${styles.btnPrimary} ${styles.btnBlock}`}
                  onClick={() => setShowCheckout(true)}
                  disabled={selectedItems.length === 0}
                >
                  {t("cart.checkout")}{" "}
                  {selectedItems.length > 0 ? `(${selectedItems.length})` : ""}
                </button>
                {selectedItems.length === 0 && (
                  <p className={styles.summaryHint}>
                    {t("cart.summary.selectHint", {
                      defaultValue:
                        "Отметьте галочкой товары, которые хотите заказать",
                    })}
                  </p>
                )}
              </div>

              {/* Дополнительно */}
              <div className={styles.summaryExtra}>
                <div className={styles.guestNote}>
                  <ShieldCheck size={18} />
                  <span>
                    {t("cart.summary.guestNote", {
                      defaultValue:
                        "Можно оформить без регистрации. После заказа вы получите номер и квитанцию.",
                    })}
                  </span>
                </div>
                <Link href="/find-order" className={styles.findOrderLink}>
                  <Search size={14} />
                  {t("cart.findOrder", { defaultValue: "Найти мой заказ" })}
                </Link>
              </div>
            </aside>
          </div>

          {/* СМЕТА */}
          <section className={styles.smeta}>
            <div className={styles.smetaHeader}>
              <div>
                <h3 className={styles.smetaTitle}>
                  {t("cart.smeta.docTitle", {
                    defaultValue: "Смета на поставку и установку оборудования",
                  })}
                </h3>
                <p className={styles.smetaSubtitle}>
                  {t("cart.smeta.subtitle", {
                    defaultValue:
                      "Все товары из корзины — можно распечатать или сохранить в PDF",
                  })}
                </p>
              </div>
              <div className={styles.smetaActions}>
                <label className={styles.customerField}>
                  <span>
                    {t("cart.smeta.customer", { defaultValue: "Заказчик" })}
                  </span>
                  <input
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t("cart.smeta.customerPlaceholder", {
                      defaultValue: "ФИО или название организации",
                    })}
                  />
                </label>
                <div className={styles.smetaButtons}>
                  <button
                    type="button"
                    className={styles.btnOutline}
                    onClick={handlePrint}
                  >
                    <Printer size={16} />
                    {t("cart.smeta.printOnly", { defaultValue: "Печать" })}
                  </button>
                  <button
                    type="button"
                    className={styles.btnPrimary}
                    onClick={handleDownloadPdf}
                    disabled={isPdfLoading}
                  >
                    <Download size={16} />
                    {isPdfLoading
                      ? t("cart.smeta.pdfLoading", {
                          defaultValue: "Создаём PDF…",
                        })
                      : t("cart.smeta.downloadPdf", {
                          defaultValue: "Скачать PDF",
                        })}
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
                    <tr key={r.id ?? i}>
                      <td className={`${styles.center} ${styles.cellNum}`}>
                        {i + 1}
                      </td>
                      <td className={styles.cellName}>{r.name}</td>
                      <td
                        className={styles.center}
                        data-label={t("cartItem.article")}
                      >
                        {r.article || "—"}
                      </td>
                      <td
                        className={styles.center}
                        data-label={t("cart.smeta.unit", {
                          defaultValue: "Ед.изм",
                        })}
                      >
                        {r.unit || t("checkoutModal.form.pcs")}
                      </td>
                      <td
                        className={styles.center}
                        data-label={t("cart.smeta.quantity", {
                          defaultValue: "Кол-во",
                        })}
                      >
                        {r.quantity}
                      </td>
                      <td
                        className={styles.right}
                        data-label={t("cart.smeta.price", {
                          defaultValue: "Цена",
                        })}
                      >
                        {r.isNoPrice
                          ? "—"
                          : `${r.price.toLocaleString("ru-RU")} ${r.isBonusOnly ? ballLabel : currency}`}
                      </td>
                      <td
                        className={`${styles.right} ${styles.cellSum}`}
                        data-label={t("cart.smeta.sum", {
                          defaultValue: "Сумма",
                        })}
                      >
                        {r.isNoPrice
                          ? t("card.contactForPrice")
                          : `${r.sum.toLocaleString("ru-RU")} ${r.isBonusOnly ? ballLabel : currency}`}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className={styles.smetaFooter}>
              <span>
                {t("cart.smeta.totalQuantity", {
                  defaultValue: "Всего товаров",
                })}
                : {totalQuantity}
              </span>
              <span className={styles.smetaTotal}>
                {t("cart.smeta.grandTotal", {
                  defaultValue: "Итого стоимость по смете",
                })}
                : {grandTotal.toLocaleString("ru-RU")} {currency}
              </span>
              {bonusTotal > 0 && (
                <span className={styles.smetaBonus}>
                  {t("cart.smeta.bonusTotal", { defaultValue: "За баллы" })}:{" "}
                  {bonusTotal.toLocaleString("ru-RU")} {ballLabel}
                </span>
              )}
            </div>
          </section>
        </>
      )}

      {showCheckout && (
        <CheckoutModal
          items={selectedItems}
          allItems={items}
          onClose={() => setShowCheckout(false)}
        />
      )}
    </div>
  );
}
