"use client";
import styles from "./Cart.module.scss";
import {
  ShoppingCart,
  Trash2,
  ClipboardCheck,
  Receipt,
  ShieldCheck,
  Search,
  ArrowRight,
  Bookmark,
  FolderOpen,
} from "lucide-react";
import CartItem from "./cart-item/CartItem";
import Link from "next/link";
import {
  useCartSummary,
  useClearCart,
  useDeleteCartItems,
} from "@/lib/cart/hooks/hooks";
import { useTranslation } from "react-i18next";
import { useState, useMemo, useSyncExternalStore, useRef, useEffect } from "react";
import CheckoutModal from "./CheckoutModal.jsx";
import SmetaBlock from "./SmetaBlock";
import SaveEstimateModal from "./saved/SaveEstimateModal";
import PageBreadcrumbs from "@/components/ui/pageBreadcrumbs/PageBreadcrumbs";
import { useMyProfile } from "@/lib/auth/hooks/hooks";
import { useSearchProductsPool } from "@/lib/products/hooks/useSearchProductsPool";
import { getAccessToken, getCustomerFromProfile } from "@/lib/cart/api/guestOrder";
import { buildRow, smetaTotals } from "@/lib/cart/smeta";
import { siteConfirm } from "@/components/ui/dialog/siteDialog";

const noopSubscribe = () => () => {};

export default function Cart() {
  const { t } = useTranslation();
  const { data: summary, isLoading } = useCartSummary();
  const items = summary?.items ?? [];
  const { mutate: clearCart, isPending: isClearing } = useClearCart();
  const { mutate: deleteItems, isPending: isDeleting } = useDeleteCartItems();
  const isPending = isClearing || isDeleting;
  const [showCheckout, setShowCheckout] = useState(false);
  const [showSave, setShowSave] = useState(false);
  const [selectedIds, setSelectedIds] = useState([]);

  // Имя заказчика для сметы: у вошедшего — из профиля, гость вводит сам
  const isAuth = useSyncExternalStore(
    noopSubscribe,
    () => !!getAccessToken(),
    () => false,
  );
  // null — гость ещё ничего не вводил: показываем имя из профиля
  const [typedName, setCustomerName] = useState(null);
  const { data: profile } = useMyProfile({ enabled: isAuth });
  const profileName = isAuth ? getCustomerFromProfile(profile).name || "" : "";
  const customerName = typedName ?? profileName;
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

  const hasSelection = selectedItems.length > 0;
  // Отмечены не все — галочка «Выбрать все» в промежуточном состоянии (—)
  const selectAllRef = useRef(null);
  useEffect(() => {
    if (selectAllRef.current)
      selectAllRef.current.indeterminate = hasSelection && !allSelected;
  }, [hasSelection, allSelected]);

  const handleDeleteSelected = async () => {
    if (!hasSelection) return;
    const ids = selectedItems.map((i) => i.id);
    const ok = await siteConfirm({
      text: allSelected
        ? t("cart.clearConfirm", {
            defaultValue: "Удалить все товары из корзины?",
          })
        : t("cart.deleteSelectedConfirm", {
            count: ids.length,
            defaultValue: "Удалить выбранные товары ({{count}}) из корзины?",
          }),
      okText: t("dialog.delete", { defaultValue: "Удалить" }),
      danger: true,
    });
    if (!ok) return;
    if (allSelected) {
      clearCart();
      setSelectedIds([]);
      return;
    }
    deleteItems(ids, {
      onSuccess: () =>
        setSelectedIds((prev) => prev.filter((id) => !ids.includes(id))),
    });
  };


  const meterUnit = t("units.meterShort", { defaultValue: "м" });
  const rows = items.map((item) => buildRow(item, articles, meterUnit));
  const { money: moneyTotal } = smetaTotals(rows);
  // Итог берём с бэка, если он есть
  const grandTotal =
    summary?.total_price != null && Number.isFinite(Number(summary.total_price))
      ? Number(summary.total_price)
      : moneyTotal;

  const selectedRows = selectedItems.map((item) =>
    buildRow(item, articles, meterUnit),
  );
  const { money: selectedMoney, bonus: selectedBonus } =
    smetaTotals(selectedRows);
  // Сохраняем отмеченные товары, а если ничего не отмечено — всю корзину
  const rowsToSave = selectedRows.length > 0 ? selectedRows : rows;

  const currency = t("cartItem.currency");
  const ballLabel = t("ball");
  const today = new Date().toLocaleDateString("ru-RU");

  const breadcrumbs = [
    { label: t("aboutCompany.breadcrumbs.home"), path: "/" },
    { label: t("navbar.catalog"), path: "/catalog" },
    { label: t("cart.card") },
  ];

  // Высота как у готовой корзины — футер не прыгает после загрузки
  if (isLoading)
    return (
      <div className={`${styles.cartWrapper} container`}>
        <div className="loader"></div>
      </div>
    );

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
            <Link href="/smety" className={styles.btnOutline}>
              <FolderOpen size={16} />
              {t("cart.savedEstimates", { defaultValue: "Сохранённые сметы" })}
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
              <div
                className={`${styles.toolbar} ${hasSelection ? styles.toolbarActive : ""}`}
              >
                <label className={styles.selectAll}>
                  <input
                    ref={selectAllRef}
                    type="checkbox"
                    checked={allSelected}
                    onChange={(e) => handleSelectAll(e.target.checked)}
                  />
                  {hasSelection ? (
                    <b key={`sel-${selectedItems.length}`} className={styles.toolbarLabel}>
                      {t("cart.selectedOf", {
                        count: selectedItems.length,
                        total: items.length,
                        defaultValue: "Выбрано {{count}} из {{total}}",
                      })}
                    </b>
                  ) : (
                    <span key="all" className={styles.toolbarLabel}>
                      {t("cart.selectAll", { defaultValue: "Выбрать все" })} (
                      {items.length})
                    </span>
                  )}
                </label>

                <button
                  type="button"
                  className={styles.deleteSelectedBtn}
                  onClick={handleDeleteSelected}
                  disabled={!hasSelection || isPending}
                  title={
                    hasSelection
                      ? undefined
                      : t("cart.selectToDelete", {
                          defaultValue: "Отметьте товары, которые нужно удалить",
                        })
                  }
                >
                  <Trash2 size={16} />
                  {t("cart.deleteSelected", { defaultValue: "Удалить выбранные" })}
                  {hasSelection ? ` (${selectedItems.length})` : ""}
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
                      {items.length}{" "}
                      {t("cart.summary.positionsShort", { defaultValue: "поз." })}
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

              <div className={styles.summaryAction}>
                <button
                  className={`${styles.btnPrimary} ${styles.btnBlock}`}
                  onClick={() => setShowCheckout(true)}
                  disabled={selectedItems.length === 0}
                >
                  {t("cart.checkout")}{" "}
                  {selectedItems.length > 0 ? `(${selectedItems.length})` : ""}
                </button>
                {/* Подсказка появляется плавно и с паузой, а не сразу */}
                <div
                  className={`${styles.summaryHintWrap} ${selectedItems.length === 0 ? styles.summaryHintShow : ""}`}
                  aria-live="polite"
                >
                  <p className={styles.summaryHint}>
                    {selectedItems.length === 0 &&
                      t("cart.summary.selectHint", {
                        defaultValue:
                          "Отметьте галочкой товары, которые хотите заказать",
                      })}
                  </p>
                </div>
                <button
                  type="button"
                  className={`${styles.btnOutline} ${styles.btnBlock} ${styles.btnSave}`}
                  onClick={() => setShowSave(true)}
                >
                  <Bookmark size={16} />
                  {t("cart.saveEstimate", {
                    defaultValue: "Сохранить товары или смету",
                  })}
                </button>
              </div>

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
                <div className={styles.extraLinks}>
                  <Link
                    href="/find-order"
                    className={`${styles.btnOutline} ${styles.btnBlock}`}
                  >
                    <Search size={16} />
                    {t("cart.findOrder", { defaultValue: "Найти мой заказ" })}
                  </Link>
                  <Link
                    href="/smety"
                    className={`${styles.btnOutline} ${styles.btnBlock}`}
                  >
                    <FolderOpen size={16} />
                    {t("cart.savedEstimates", {
                      defaultValue: "Сохранённые сметы",
                    })}
                  </Link>
                </div>
              </div>
            </aside>
          </div>

          <SmetaBlock
            rows={rows}
            date={today}
            grandTotal={grandTotal}
            customerName={customerName}
            onCustomerChange={setCustomerName}
            subtitle={t("cart.smeta.subtitle", {
              defaultValue:
                "Все товары из корзины — можно распечатать или сохранить в PDF и Excel",
            })}
          />
        </>
      )}

      {showSave && (
        <SaveEstimateModal
          rows={rowsToSave}
          customerName={customerName}
          onClose={() => setShowSave(false)}
        />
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
