"use client";
import { useState, useEffect } from "react";
import { IoCartOutline, IoCart } from "react-icons/io5";
import { FaWhatsapp } from "react-icons/fa";
import Image from "next/image";
import "./ProductCard.scss";
import { productApi } from "@/lib/products/api/useProducts";
import { useTranslation } from "react-i18next";
import {
  useCart,
  useCreateCartItem,
  useDeleteCartItem,
  useUpdateCartItem,
} from "@/lib/cart/hooks/hooks";
import {
  getMaxQty,
  getMeterInfo,
  getMeterMax,
  getMinQty,
} from "@/lib/cart/units";
import QuantityInput from "@/components/ui/quantity/QuantityInput";
import { useSiteSettings } from "@/lib/settings/hook";
import { useQuery } from "@tanstack/react-query";
import { getDealerPrice } from "@/lib/dealer/price";
import RecoButtons, { RecoHiddenBanner } from "@/components/reco/RecoButtons";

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

const ProductCard = ({ productId, seoH1, initialProduct }) => {
  const [activeImage, setActiveImage] = useState(null);
  // Количество для корзины: штуки, а у кабеля — метры
  const [count, setCount] = useState(1);
  // Кабель: покупать по метрам ("m") или бухтами ("roll")
  const [mode, setMode] = useState("m");
  const { t } = useTranslation();
  const { settings } = useSiteSettings();

  const { data: product, isLoading: loading } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => productApi.getById(productId),
    enabled: !!productId,
    // Товар с сервера виден сразу; свежая цена и наличие догружаются
    initialData: initialProduct ?? undefined,
    initialDataUpdatedAt: 0,
  });

  const { data: cartItems } = useCart();
  const { mutate: addToCart, isPending: isAdding } = useCreateCartItem();
  const { mutate: deleteFromCart, isPending: isDeleting } = useDeleteCartItem();
  const { mutate: updateCart, isPending: isUpdating } = useUpdateCartItem();

  // Пока товар грузится, id нет — иначе undefined === undefined
  // находил первый попавшийся товар корзины и брал его количество
  const cartItem =
    product?.id != null
      ? cartItems?.find(
          (item) =>
            item.product?.id === product.id || item.product_id === product.id,
        )
      : undefined;
  const isInCart = !!cartItem;
  const isAvailable = product?.is_available;

  // Открыли другой товар — количество с прошлого товара не переносим
  const [shownId, setShownId] = useState(productId);
  if (productId !== shownId) {
    setShownId(productId);
    setCount(1);
    setMode("m");
  }

  // Количество берём из корзины, когда она обновилась
  const [syncedItem, setSyncedItem] = useState(undefined);
  if (cartItem !== syncedItem) {
    setSyncedItem(cartItem);
    if (cartItem?.quantity) setCount(cartItem.quantity);
    // В корзине больше, чем можно взять по метрам (2 бухты оптики) — бухтами
    if (
      getMeterInfo(product)?.roll &&
      cartItem?.quantity > getMeterMax(product)
    )
      setMode("roll");
  }

  // Новый товар — показываем его первое фото
  const [shownProduct, setShownProduct] = useState(undefined);
  if (product !== shownProduct) {
    setShownProduct(product);
    if (product) {
      const imgs =
        product.existing_images?.map((img) => img.image).filter(Boolean) || [];
      setActiveImage(imgs[0] || PRODUCT_PLACEHOLDER);
    }
  }

  const images =
    product?.existing_images?.map((img) => img.image).filter(Boolean) || [];
  const displayImages = images.length > 0 ? images : [PRODUCT_PLACEHOLDER];
  const currentImage = activeImage || displayImages[0];

  // Кабель на метры: цена за 1 м, можно выбрать бухты (305 м и т. п.)
  const meter = getMeterInfo(product);
  // Сколько можно положить в одну строку корзины (с бэка: max_quantity)
  const maxLine = getMaxQty(product);
  // Бухта больше лимита корзины — только по метрам
  const roll = meter?.roll && meter.roll <= maxLine ? meter.roll : null;
  const byRoll = !!meter && !!roll && mode === "roll";
  const meterShort = t("units.meterShort", { defaultValue: "м" });
  const unitLabel = !meter
    ? t("checkoutModal.form.pcs")
    : byRoll
      ? t("units.rollShort", { defaultValue: "бухт." })
      : meterShort;
  // По метрам: от минимума (у оптики 50 м) до максимума (у оптики — бухта)
  const minLine = meter ? getMinQty(product) : 1;
  const meterMax = meter ? getMeterMax(product) : maxLine;
  const qty =
    meter && !byRoll ? Math.min(meterMax, Math.max(minLine, count)) : count;
  // В поле — бухты или метры/штуки; в корзину всегда уходят метры/штуки
  const shownCount = byRoll ? Math.max(1, Math.round(qty / roll)) : qty;
  // Упёрлись в лимит (бухтами — сколько целых влезает)
  const maxQty = byRoll ? Math.floor(maxLine / roll) * roll : maxLine;
  const atLimit = qty >= maxQty;
  const setQuantity = (n) => {
    const next = byRoll ? n * roll : n;
    setCount(next);
    // Товар уже в корзине — сразу меняем количество и там
    if (cartItem?.id && next !== cartItem.quantity)
      updateCart({ id: cartItem.id, quantity: next });
  };
  const switchMode = (next) => {
    if (next === mode) return;
    setMode(next);
    // Бухты: округляем метры до целых бухт
    if (next === "roll" && roll) {
      const rolls = Math.min(
        Math.floor(maxLine / roll),
        Math.max(1, Math.round(qty / roll)),
      );
      const meters = rolls * roll;
      setCount(meters);
      if (cartItem?.id && meters !== cartItem.quantity)
        updateCart({ id: cartItem.id, quantity: meters });
    }
    // Метры: держим в пределах «от … до …» (у оптики 50–1000 м)
    if (next === "m") {
      const meters = Math.min(meterMax, Math.max(minLine, qty));
      setCount(meters);
      if (cartItem?.id && meters !== cartItem.quantity)
        updateCart({ id: cartItem.id, quantity: meters });
    }
  };
  const productName = product?.name || t("productCard.notFound");
  // Описание без слова «Описание» в начале
  const productDescription = String(product?.description || "").replace(
    /^\s*(описание|description|сүрөттөмө)\s*[:\-–—]?\s*/i,
    "",
  );
  const shortDescription =
    productDescription.length > 150
      ? `${productDescription.slice(0, 150)}...`
      : productDescription;
  const parsedPrice = Number(product?.price);
  const formattedPrice = Number.isFinite(parsedPrice)
    ? parsedPrice.toLocaleString()
    : product?.price || "0";
  const bonusPrice = Number(product?.bonus_price) || 0;
  const hasPrice = parsedPrice > 0;
  // За баллы — только если цены нет, а баллы указаны (bonus_price > 0)
  const isBonusOnly = !hasPrice && bonusPrice > 0;
  // «Свяжитесь с нами насчёт цены» + WhatsApp:
  // дорогой товар ИЛИ у товара нет ни цены, ни баллов (как у Delta)
  const dealerPrice = getDealerPrice(product);
  // Цена одной единицы: у дилера — дилерская
  const unitPrice = Number(dealerPrice || parsedPrice) || 0;
  // Дилер видит свою цену и может купить даже дорогой товар
  const isHighPrice =
    !dealerPrice &&
    ((Number.isFinite(parsedPrice) && parsedPrice >= HIGH_PRICE_LIMIT) ||
      (!hasPrice && !isBonusOnly));
  // «N бонусов» показываем, только если бонусы больше 0
  const bonusAmount = Number(product?.bonus) || 0;
  const whatsappMessage = isHighPrice
    ? `Здравствуйте! Интересует товар: ${product?.name || "-"}, артикул: ${product?.article || "-"}.`
    : `Здравствуйте! Интересует товар: ${product?.name || "-"}, артикул: ${product?.article || "-"}, цена: ${formattedPrice} сом.`;
  const whatsappLink = buildWhatsAppLink(
    settings?.whatsapp,
    settings?.phone,
    whatsappMessage,
  );

  const handleCartClick = () => {
    if (!product?.id) return;

    if (isInCart) {
      deleteFromCart(cartItem.id);
    } else {
      addToCart({ product_id: product.id, quantity: qty });
    }
  };

  // Пока товар грузится, H1 с бэкенда скрыт визуально, но есть в HTML для поисковиков
  if (loading)
    return (
      <>
        {seoH1 ? <h1 className="sr-only">{seoH1}</h1> : null}
        <div className="loader"></div>
      </>
    );
  if (!product)
    return (
      <div className="product text-center">{t("productCard.notFound")}</div>
    );

  return (
    <>
      <RecoHiddenBanner product={product} />
      <div className="product">
        <div className="product__gallery">
          <div className="product__thumbs">
            {displayImages.map((img) => (
              <button
                key={img}
                className={`product__thumb ${currentImage === img ? "active" : ""}`}
                onClick={() => setActiveImage(img)}
                type="button"
              >
                <Image
                  src={img}
                  alt={`${productName} preview`}
                  width={82}
                  height={82}
                />
              </button>
            ))}
          </div>

          <div className="product__image">
            <Image
              src={currentImage}
              alt={productName}
              width={471}
              height={471}
            />
          </div>
        </div>

        <div
          className={`product__info ${isHighPrice || !isAvailable ? "product__info--compact" : ""}`}
        >
          <p className="product__article">
            {t("productCard.article")}: {product.article || "-"}
          </p>
          <h1 className="product__desc">{productName}</h1>
          <p
            className="product__descip line-clamp-3"
            title={productDescription}
          >
            {shortDescription}
          </p>
          {isHighPrice ? (
            // Как у Delta: текст, сразу под ним кнопка WhatsApp
            <div className="product__contact">
              <div className="product__contact-title">
                {t("card.contactForPrice")}
              </div>
              {whatsappLink && (
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noreferrer"
                  className="product__contact-btn"
                >
                  <FaWhatsapp size={18} />
                  {t("card.writeToWhatsApp")}
                </a>
              )}
              <p className="product__contact-note">
                {t("card.checkAvailabilityInStore", {
                  defaultValue: "Уточняйте наличие товара в магазине",
                })}
              </p>
            </div>
          ) : dealerPrice ? (
            <div className="product__dealer">
              {hasPrice && (
                <div className="product__price-row">
                  <span className="product__price-label">
                    {t("card.retailPrice")}
                  </span>
                  <span className="product__price-retail">
                    {formattedPrice} {t("productCard.currency")}
                  </span>
                </div>
              )}
              <div className="product__price-row">
                <span className="product__price-label">
                  {t("card.dealerPrice")}
                </span>
                <span className="product__price product__price--dealer">
                  {dealerPrice.toLocaleString()} {t("productCard.currency")}
                </span>
              </div>
              {isAvailable && (
                <p className="product__dealer-note">
                  {t("card.dealerCartNote")}
                </p>
              )}
            </div>
          ) : isBonusOnly ? (
            <div className="product__price product__price--bonus">
              {bonusPrice} {t("productCard.bonusPoints", t("ball"))}
            </div>
          ) : (
            <>
              <div className="product__price">
                {formattedPrice} {t("productCard.currency")}
                {meter && (
                  <span className="product__price-unit">
                    {" "}
                    {t("units.perMeter", { defaultValue: "за 1 м" })}
                  </span>
                )}
              </div>
              {bonusAmount > 0 && (
                <div className="product__bonus">
                  {bonusAmount} {t("productCard.bonuses")}
                </div>
              )}
            </>
          )}

          <RecoButtons product={product} variant="panel" />

          {!isHighPrice && isAvailable && (
            <div className="product__buy">
            {meter && roll && (
              <div
                className="product__units"
                role="radiogroup"
                aria-label={t("units.howToBuy", { defaultValue: "Как покупать" })}
              >
                <button
                  type="button"
                  role="radio"
                  aria-checked={!byRoll}
                  className={!byRoll ? "active" : ""}
                  onClick={() => switchMode("m")}
                >
                  {t("units.byMeter", { defaultValue: "По метрам" })}
                </button>
                <button
                  type="button"
                  role="radio"
                  aria-checked={byRoll}
                  className={byRoll ? "active" : ""}
                  onClick={() => switchMode("roll")}
                >
                  {t("units.byRoll", {
                    roll,
                    defaultValue: "Бухтой ({{roll}} м)",
                  })}
                </button>
              </div>
            )}
            <div className="product__actions">
              <div className="product__qty">
                <QuantityInput
                  className="counter"
                  value={shownCount}
                  min={byRoll ? 1 : minLine}
                  max={
                    byRoll ? Math.max(1, Math.floor(maxLine / roll)) : meterMax
                  }
                  onChange={setQuantity}
                  disabled={isUpdating}
                  label={t("cart.smeta.quantity", { defaultValue: "Кол-во" })}
                />
                <span className="product__qty-unit">{unitLabel}</span>
              </div>

              <button
                className={`add-to-cart ${isInCart ? "add-to-cart--active" : ""}`}
                onClick={handleCartClick}
                disabled={isAdding || isDeleting}
              >
                {isInCart ? <IoCart size={20} /> : <IoCartOutline size={20} />}
                {t("productCard.addToCart")}
              </button>
            </div>
            {meter && !byRoll && (
              <div className="product__quick">
                {[50, 100, 200, 250]
                  .filter((n) => n >= minLine && n <= meterMax)
                  .map((n) => (
                    <button
                      key={n}
                      type="button"
                      className={qty === n ? "active" : ""}
                      onClick={() => setQuantity(n)}
                    >
                      {n} {meterShort}
                    </button>
                  ))}
              </div>
            )}
            {/* Итог виден сразу (без выскакивания), сумма мягко «пульсирует» при изменении */}
            {unitPrice > 0 && (
              <p className="product__total">
                {t("units.total", { defaultValue: "Итого" })}:{" "}
                {meter ? `${qty.toLocaleString("ru-RU")} ${meterShort} × ` : `${qty} × `}
                {unitPrice.toLocaleString("ru-RU")} ={" "}
                <b key={qty} className="product__sum">
                  {(qty * unitPrice).toLocaleString("ru-RU")}{" "}
                  {t("productCard.currency")}
                </b>
              </p>
            )}
            {/* Лимит сервера: больше 1000 в одной позиции не принимается */}
            <div
              className={`product__limit ${atLimit ? "product__limit--show" : ""}`}
              aria-live="polite"
            >
              <p>
                {atLimit && (
                  <>
                    {t("units.limitNote", {
                      max: maxLine.toLocaleString("ru-RU"),
                      unit: meter ? meterShort : t("checkoutModal.form.pcs"),
                      defaultValue:
                        "На сайте можно заказать до {{max}} {{unit}} в одной позиции. Нужно больше — напишите нам, оформим любой объём.",
                    })}{" "}
                    {whatsappLink && (
                      <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
                        {t("units.limitLink", { defaultValue: "Написать в WhatsApp" })}
                      </a>
                    )}
                  </>
                )}
              </p>
            </div>
            </div>
          )}

          {/* Цена есть, но нет в наличии — тот же дизайн, что и «Свяжитесь с нами» */}
          {!isHighPrice && !isAvailable && (
            <div className="product__contact">
              <div className="product__contact-title">
                {t("card.checkAvailability")}
              </div>
              <a
                href={
                  whatsappLink ??
                  settings?.whatsapp ??
                  `tel:${settings?.phone ?? ""}`
                }
                target="_blank"
                rel="noreferrer"
                className="product__contact-btn"
              >
                <FaWhatsapp size={18} />
                {t("card.writeToWhatsApp")}
              </a>
              <p className="product__contact-note">
                {t("card.checkAvailabilityInStore", {
                  defaultValue: "Уточняйте наличие товара в магазине",
                })}
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default ProductCard;
