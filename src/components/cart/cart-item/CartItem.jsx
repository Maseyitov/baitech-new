"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./CartItem.module.scss";
import { Trash2, Minus, Plus } from "lucide-react";
import { useDeleteCartItem, useUpdateCartItem } from "@/lib/cart/hooks/hooks";
import { useTranslation } from "react-i18next";
import { getProductImage } from "@/lib/cart/api/guestOrder";
import { getDealerPrice } from "@/lib/dealer/price";
import { getMaxQty, getMinQty, isMeterProduct } from "@/lib/cart/units";
import QuantityInput from "@/components/ui/quantity/QuantityInput";
import { productHref } from "@/lib/catalog/links";

export default function CartItem({ item, checked, onToggle, index = 0 }) {
  const { t } = useTranslation();
  const product = item.product || {};
  const discount = Number(product?.discount || 0);
  const hasDiscount = discount > 0;
  const { mutate: deleteItem, isPending: isDeleting } = useDeleteCartItem();
  const { mutate: updateItem, isPending } = useUpdateCartItem();
  const imageSrc = getProductImage(product);
  const productLink = product.id ? productHref(product) : null;

  const handleDelete = () => {
    if (item.id) deleteItem(item.id);
  };

  const handleQuantity = (quantity) => {
    if (quantity >= Math.min(getMinQty(product), item.quantity || 1))
      updateItem({ id: item.id, quantity });
  };
  // Кабель продаётся на метры: количество в метрах
  const unitLabel = isMeterProduct(product)
    ? t("units.meterShort", { defaultValue: "м" })
    : t("checkoutModal.form.pcs");

  // У дилера строка считается по дилерской цене
  const rawPrice = getDealerPrice(product) ?? product?.price ?? item.price;
  const numericPrice =
    rawPrice === null || rawPrice === undefined || rawPrice === ""
      ? null
      : Number(rawPrice);
  const bonusPrice = Number(product?.bonus_price) || 0;
  const hasPrice = numericPrice > 0;
  // За баллы — только если цены нет, а баллы указаны
  const isBonusOnly = !hasPrice && bonusPrice > 0;
  // Нет ни цены, ни баллов — цена по запросу
  const isNoPrice = !hasPrice && !isBonusOnly;
  const lineTotal = Number(
    item.total_price ?? (numericPrice || 0) * item.quantity,
  );
  // Цена за единицу, по которой считается сумма строки (с бэка: unit_price)
  const serverUnitPrice = Number(item.unit_price);
  const unitPrice =
    serverUnitPrice > 0
      ? serverUnitPrice
      : item.total_price != null && item.quantity > 0
        ? lineTotal / item.quantity
        : numericPrice;

  return (
    <div
      className={`${styles.card} ${checked ? styles.cardSelected : ""} ${isDeleting ? styles.cardRemoving : ""}`}
      style={{ animationDelay: `${Math.min(index, 8) * 60}ms` }}
    >
      <label
        className={styles.selectBox}
        title={t("cart.select", { defaultValue: "Выбрать для заказа" })}
      >
        <input
          type="checkbox"
          className={styles.checkbox}
          checked={checked}
          onChange={(e) => onToggle(e.target.checked)}
        />
      </label>

      <div className={styles.imageBlock}>
        {product.is_available !== undefined && (
          <span className={styles.badge}>
            {product.is_available
              ? t("cartItem.inStock")
              : t("cartItem.outOfStock")}
          </span>
        )}
        {hasDiscount && <span className={styles.discount}>-{discount}%</span>}
        {imageSrc && (
          <Image
            src={imageSrc}
            alt={product.name || "product"}
            width={160}
            height={160}
          />
        )}
      </div>

      <div className={styles.infoBlock}>
        <div className={styles.header}>
          <span className={styles.article}>
            {product.article
              ? `${t("cartItem.article")}: ${product.article}`
              : ""}
          </span>
          <button
            className={styles.deleteBtn}
            onClick={handleDelete}
            disabled={isDeleting}
            aria-label={t("cart.remove", { defaultValue: "Удалить" })}
          >
            <Trash2 size={18} />
          </button>
        </div>

        {productLink ? (
          <Link href={productLink} className={styles.itemTitle}>
            {product.name}
          </Link>
        ) : (
          <h4 className={styles.itemTitle}>{product.name}</h4>
        )}
        <p className={styles.description}>
          {product.description?.slice(0, 85)}
          {product.description?.length > 85 ? "..." : ""}
        </p>

        <div className={styles.footer}>
          <div className={styles.qtyWrap}>
            <QuantityInput
              className={styles.counter}
              value={item.quantity}
              min={Math.min(getMinQty(product), item.quantity || 1)}
              max={getMaxQty(product)}
              onChange={handleQuantity}
              disabled={isPending}
              minus={<Minus size={16} />}
              plus={<Plus size={16} />}
              label={t("cart.smeta.quantity", { defaultValue: "Кол-во" })}
            />
            <span className={styles.qtyUnit}>{unitLabel}</span>
          </div>

          <div className={styles.priceRow}>
            {hasPrice && Number(product.bonus) > 0 && (
              <div className={styles.bonus}>
                +{Number((product.bonus || 0) * item.quantity).toLocaleString()}{" "}
                {t("cartItem.bonuses")}
              </div>
            )}
            <div className={styles.price} key={lineTotal}>
              {isNoPrice
                ? t("card.contactForPrice")
                : isBonusOnly
                  ? `${Number(bonusPrice * item.quantity).toLocaleString()} ${t("ball")}`
                  : `${lineTotal.toLocaleString("ru-RU")} ${t("cartItem.currency")}`}
            </div>
            {/* Строка цены за единицу есть всегда — блок не прыгает при смене количества */}
            {hasPrice && (
              <div className={styles.unitPrice}>
                {Number(unitPrice).toLocaleString("ru-RU", {
                  maximumFractionDigits: 2,
                })}{" "}
                {t("cartItem.currency")}
                /{unitLabel} × {item.quantity}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
