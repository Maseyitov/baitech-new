"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { IoCart, IoCartOutline } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import {
  useCart,
  useCreateCartItem,
  useDeleteCartItem,
} from "@/lib/cart/hooks/hooks";
import { useSiteSettings } from "@/lib/settings/hook";
import { getDealerPrice } from "@/lib/dealer/price";
import RecoButtons, { useRecoHidden } from "@/components/reco/RecoButtons";
import styles from "./CatalogRowCard.module.scss";
import {
  getCartRoll,
  getMaxQty,
  getMinQty,
  isMeterProduct,
} from "@/lib/cart/units";
import { productHref } from "@/lib/catalog/links";

const HIGH_PRICE_LIMIT = 100000;
const PRODUCT_PLACEHOLDER = "/product-placeholder.svg";

const buildWhatsAppLink = (whatsapp, phone, message) => {
  const encodedMessage = encodeURIComponent(message);
  const raw = String(whatsapp || "").trim();

  if (raw) {
    if (/^https?:\/\//i.test(raw)) {
      try {
        const url = new URL(raw);
        url.searchParams.set("text", message);
        return url.toString();
      } catch {
        const separator = raw.includes("?") ? "&" : "?";
        return `${raw}${separator}text=${encodedMessage}`;
      }
    }
    const digits = raw.replace(/\D/g, "");
    if (digits) return `https://wa.me/${digits}?text=${encodedMessage}`;
  }

  const phoneDigits = String(phone || "").replace(/\D/g, "");
  if (phoneDigits) return `https://wa.me/${phoneDigits}?text=${encodedMessage}`;
  return null;
};

/**
 * Карточка товара строкой — как у Delta.
 *  variant="big"     — большое фото слева, справа название, артикул, количество, цена, кнопка
 *  variant="compact" — маленькое фото, название и цена посередине, количество и кнопка справа
 */
export default function CatalogRowCard({
  product,
  variant = "big",
  brandName,
}) {
  const { t } = useTranslation();
  const { settings } = useSiteSettings();
  // Кабель: считаем в метрах, шаг — целая бухта; остальное — штуки
  const cartRoll = getCartRoll(product);
  const step = cartRoll ?? 1;
  // Меньше минимума не продаём (у оптики без бухты в корзине — от 50 м)
  const minQty = cartRoll ?? getMinQty(product);
  const maxLine = getMaxQty(product);
  const maxQty = cartRoll ? Math.floor(maxLine / cartRoll) * cartRoll : maxLine;
  const [count, setCount] = useState(minQty);

  const productId =
    product?.id ?? product?.pk ?? product?.product_id ?? product?.product?.id;
  const detailPath = productId
    ? productHref({ id: productId, slug: product.slug })
    : "#";
  const imageUrl = product?.existing_images?.[0]?.image || PRODUCT_PLACEHOLDER;

  const { data: cartItems } = useCart();
  const { mutate: addToCart, isPending: isAdding } = useCreateCartItem();
  const { mutate: deleteFromCart, isPending: isDeleting } = useDeleteCartItem();
  const cartItem = cartItems?.find(
    (item) => item.product?.id === productId || item.product_id === productId,
  );
  const isInCart = !!cartItem;

  // Количество берём из корзины, когда она обновилась
  const [syncedItem, setSyncedItem] = useState(undefined);
  if (cartItem !== syncedItem) {
    setSyncedItem(cartItem);
    if (cartItem?.quantity) setCount(cartItem.quantity);
  }

  const isAvailable = product?.is_available;
  const isRecoHidden = useRecoHidden(product, "row");
  const discount = Number(product?.discount || 0);
  const numericPrice =
    product?.price === null ||
    product?.price === undefined ||
    product?.price === ""
      ? null
      : Number(product.price);
  const hasPrice = numericPrice > 0;
  const formattedPrice = hasPrice ? numericPrice.toLocaleString("ru-RU") : "-";
  const oldPrice = Number(product?.old_price) || 0; // если бэк пришлёт старую цену
  const bonusPrice = Number(product?.bonus_price) || 0;
  const isBonusOnly = !hasPrice && bonusPrice > 0;
  // «Свяжитесь с нами насчёт цены»: дорогой товар ИЛИ нет ни цены, ни баллов
  const dealerPrice = getDealerPrice(product);
  // Дилер видит свою цену и может купить даже дорогой товар
  const isHighPrice =
    !dealerPrice &&
    ((hasPrice && numericPrice >= HIGH_PRICE_LIMIT) ||
      (!hasPrice && !isBonusOnly));
  const bonusAmount = Number(product?.bonus) || 0;
  const brand =
    brandName ||
    product?.brand_name ||
    (typeof product?.brand === "object" ? product.brand?.name : "");

  const whatsappMessage = isHighPrice
    ? `Здравствуйте! Интересует товар: ${product?.name || "-"}, артикул: ${product?.article || "-"}.`
    : `Здравствуйте! Интересует товар: ${product?.name || "-"}, артикул: ${product?.article || "-"}, цена: ${formattedPrice} сом.`;
  const whatsappLink =
    buildWhatsAppLink(settings?.whatsapp, settings?.phone, whatsappMessage) ??
    (settings?.phone ? `tel:${settings.phone}` : null);

  const handleCart = () => {
    if (!productId) return;
    if (isInCart) deleteFromCart(cartItem.id);
    else addToCart({ product_id: productId, quantity: count });
  };

  const canBuy = isAvailable && !isHighPrice;

  const priceBlock = canBuy && dealerPrice ? (
    <div className={`${styles.priceBlock} ${styles.dealerBlock}`}>
      {hasPrice && (
        <span className={styles.priceItem}>
          <span className={styles.priceLabel}>{t("card.retailPrice")}</span>
          <span className={styles.retailPrice}>
            {formattedPrice} {t("card.currency")}
          </span>
        </span>
      )}
      <span className={styles.priceItem}>
        <span className={styles.priceLabel}>{t("card.dealerPrice")}</span>
        <span className={`${styles.price} ${styles.dealerPrice}`}>
          {dealerPrice.toLocaleString("ru-RU")} {t("card.currency")}
        </span>
      </span>
    </div>
  ) : canBuy && (
    <div className={styles.priceBlock}>
      {oldPrice > numericPrice && (
        <span className={styles.oldPrice}>
          {oldPrice.toLocaleString("ru-RU")} {t("card.currency")}
        </span>
      )}
      <span className={styles.price}>
        {isBonusOnly
          ? `${bonusPrice} ${t("ball")}`
          : `${formattedPrice} ${t("card.currency")}`}
      </span>
      {!isBonusOnly && bonusAmount > 0 && (
        <span className={styles.bonus}>
          +{bonusAmount} {t("card.bonuses")}
        </span>
      )}
    </div>
  );

  const counter = canBuy && (
    <div className={styles.counter}>
      <button
        type="button"
        onClick={() => setCount((c) => Math.max(minQty, c - step))}
        disabled={count <= minQty}
        aria-label="-"
      >
        −
      </button>
      <span>
        {count}
        {isMeterProduct(product)
          ? ` ${t("units.meterShort", { defaultValue: "м" })}`
          : ""}
      </span>
      <button
        type="button"
        onClick={() => setCount((c) => Math.min(maxQty, c + step))}
        disabled={count >= maxQty}
        aria-label="+"
      >
        +
      </button>
    </div>
  );

  const cartButton = canBuy && (
    <button
      type="button"
      className={`${styles.cartBtn} ${isInCart ? styles.cartBtnActive : ""}`}
      onClick={handleCart}
      disabled={isAdding || isDeleting}
    >
      {isInCart ? <IoCart size={20} /> : <IoCartOutline size={20} />}
      <span>{t("productCard.addToCart")}</span>
    </button>
  );

  // Нет цены / дорогой / нет в наличии: текст сверху, кнопка WhatsApp под ним
  const contactBlock = !canBuy && (
    <div className={styles.contact}>
      {!isHighPrice && hasPrice && (
        <span className={styles.price}>
          {formattedPrice} {t("card.currency")}
        </span>
      )}
      <p className={styles.contactTitle}>
        {isHighPrice ? t("card.contactForPrice") : t("card.checkAvailability")}
      </p>
      {whatsappLink && (
        <a
          href={whatsappLink}
          target="_blank"
          rel="noreferrer"
          className={styles.whatsappBtn}
        >
          <FaWhatsapp size={16} />
          <span>{t("card.writeToWhatsApp")}</span>
        </a>
      )}
    </div>
  );

  const badges = (
    <>
      <span
        className={`${styles.badge} ${isAvailable ? styles.available : styles.waiting}`}
      >
        {isAvailable ? t("card.inStock") : t("card.outOfStock")}
      </span>
      {discount > 0 && <span className={styles.discount}>-{discount}%</span>}
    </>
  );

  const image = (
    <Link href={detailPath} className={styles.imageBox}>
      {badges}
      <Image
        src={imageUrl}
        alt={product?.name || "product"}
        width={variant === "big" ? 360 : 160}
        height={variant === "big" ? 360 : 160}
        className={`${styles.image} ${isRecoHidden ? styles.imageHidden : ""}`}
        sizes={variant === "big" ? "(max-width: 768px) 90vw, 360px" : "160px"}
      />
      <RecoButtons product={product} variant="row" />
    </Link>
  );

  if (variant === "compact") {
    return (
      <div className={`${styles.card} ${styles.compact}`}>
        {image}

        <div className={styles.info}>
          <span className={styles.article}>
            {t("card.article")}: {product?.article || "-"}
          </span>
          <Link href={detailPath} className={styles.name} title={product?.name}>
            {product?.name}
          </Link>
          {priceBlock}
        </div>

        <div className={styles.actions}>
          {counter}
          {cartButton}
          {contactBlock}
        </div>
      </div>
    );
  }

  return (
    <div className={`${styles.card} ${styles.big}`}>
      {image}

      <div className={styles.info}>
        <Link href={detailPath} className={styles.name} title={product?.name}>
          {product?.name}
        </Link>
        {brand && <span className={styles.brand}>{brand}</span>}
        <span className={styles.article}>
          {t("card.article")}: {product?.article || "-"}
        </span>

        {counter}
        {priceBlock}
        {cartButton}
        {contactBlock}
      </div>
    </div>
  );
}
