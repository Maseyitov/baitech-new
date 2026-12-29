"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  Check,
  ChevronDown,
  ChevronRight,
  Clock,
  CreditCard,
  FileText,
  MapPin,
  Package,
  Phone,
  Store,
  Truck,
  User,
  X,
} from "lucide-react";
import { productHref } from "@/lib/catalog/links";
import { getOrderDate, getStatusCode } from "@/lib/cart/api/guestOrder";
import { getOrderLine } from "@/lib/order/history";
import styles from "./OrderHistory.module.scss";

const DONE = { tone: styles.done, Icon: Check };
const WAIT = { tone: styles.wait, Icon: Clock };
const FAIL = { tone: styles.fail, Icon: X };
const STATUS_VIEW = {
  delivered: DONE,
  completed: DONE,
  in_stock: DONE,
  ready: DONE,
  paid: DONE,
  paid_with_bonus: DONE,
  on_the_way: { tone: styles.way, Icon: Truck },
  cancelled: FAIL,
  canceled: FAIL,
  returned: FAIL,
  not_paid: FAIL,
  expired: FAIL,
};

const PAYMENT_LABELS = {
  cash: "checkoutModal.form.payCash",
  qr: "checkoutModal.form.payQr",
  bonus: "guestOrder.payment.bonus",
};

const MAX_THUMBS = 3;

const formatSum = (value) =>
  (Number(value) || 0).toLocaleString("ru-RU", { maximumFractionDigits: 2 });

function StatusBadge({ code }) {
  const { t } = useTranslation();
  if (!code) return null;
  const { tone, Icon } = STATUS_VIEW[code] || WAIT;
  return (
    <span className={`${styles.badge} ${tone}`}>
      <Icon size={15} aria-hidden="true" />
      {t([`status.${code}`, `guestOrder.statuses.${code}`], {
        defaultValue: code,
      })}
    </span>
  );
}

function ProductPhoto({ src, size, className }) {
  return src ? (
    <Image src={src} alt="" width={size} height={size} className={className} />
  ) : (
    <span className={`${className} ${styles.noPhoto}`}>
      <Package size={size / 2.5} aria-hidden="true" />
    </span>
  );
}

function OrderLine({ line, orderStatus, onLeave }) {
  const { t } = useTranslation();
  const currency = t("cartItem.currency");
  const name =
    line.name ||
    t(line.isRemoved ? "guestOrder.productRemoved" : "guestOrder.product");
  const isLink = line.id != null || !!line.slug;

  const content = (
    <>
      <ProductPhoto src={line.image} size={76} className={styles.photo} />
      <span className={styles.lineText}>
        <span className={styles.lineName}>{name}</span>
        {line.article && (
          <span className={styles.muted}>
            {t("cartItem.article")}: {line.article}
          </span>
        )}
        <span className={styles.muted}>
          {line.qty} {line.unit || t("checkoutModal.form.pcs")}
          {line.price > 0 && ` × ${formatSum(line.price)} ${currency}`}
        </span>
        {line.status && line.status !== orderStatus && (
          <StatusBadge code={line.status} />
        )}
      </span>
      <span className={styles.lineSum}>
        {formatSum(line.sum)} {currency}
      </span>
      {isLink && (
        <ChevronRight size={20} className={styles.arrow} aria-hidden="true" />
      )}
    </>
  );

  return isLink ? (
    <Link
      href={productHref({ id: line.id, slug: line.slug })}
      className={`${styles.line} ${styles.lineLink}`}
      onClick={onLeave}
    >
      {content}
    </Link>
  ) : (
    <div className={styles.line}>{content}</div>
  );
}

export default function OrderRow({
  order,
  orderHref,
  productsById,
  showCustomer,
  isOpen: isOpenProp,
  onToggle,
  onLeave,
}) {
  const { t, i18n } = useTranslation();
  const lines = (order.items || []).map((item) => ({
    key: item.id,
    ...getOrderLine(item, order, productsById),
  }));
  const status = getStatusCode(order);
  const date = getOrderDate(order, i18n.language);
  const total = `${formatSum(order.total_price)} ${t("cartItem.currency")}`;
  const name = order.customer_name;
  const phone = order.customer_phone || order.phone_number;
  const isPickup = order.delivery_method === "pickup";
  const address = order.address || (isPickup && t("footer.address.street"));
  const contentId = `order-${order.id}`;

  const details = [
    { key: "name", Icon: User, label: "orderHistory.recipient", value: name },
    {
      key: "phone",
      Icon: Phone,
      label: "checkoutModal.form.phone",
      value: phone && (
        <a href={`tel:${String(phone).replace(/[^\d+]/g, "")}`}>{phone}</a>
      ),
    },
    {
      key: "delivery",
      Icon: isPickup ? Store : Truck,
      label: "guestOrder.deliveryMethod",
      value:
        order.delivery_method &&
        t(`checkoutModal.form.${isPickup ? "pickup" : "delivery"}`),
    },
    {
      key: "payment",
      Icon: CreditCard,
      label: "checkoutModal.form.payment",
      value:
        PAYMENT_LABELS[order.payment_method] &&
        t(PAYMENT_LABELS[order.payment_method]),
    },
    {
      key: "address",
      Icon: MapPin,
      label: "checkoutModal.form.address",
      value: address,
    },
  ].filter((item) => item.value);

  // Нет ни товаров, ни данных — раскрывать нечего
  const canOpen = lines.length > 0 || details.length > 0 || !!orderHref;
  const isOpen = canOpen && isOpenProp;
  // Содержимое рисуем после первого открытия — чтобы не грузить фото всех заказов
  const [wasOpen, setWasOpen] = useState(isOpen);
  if (isOpen && !wasOpen) setWasOpen(true);

  const Head = canOpen ? "button" : "div";
  const headProps = canOpen && {
    type: "button",
    onClick: onToggle,
    "aria-expanded": isOpen,
    "aria-controls": contentId,
  };

  return (
    <article className={`${styles.order} ${isOpen ? styles.orderOpen : ""}`}>
      <Head className={styles.head} {...headProps}>
        <span className={styles.thumbs}>
          {lines.slice(0, MAX_THUMBS).map((line) => (
            <ProductPhoto
              key={line.key}
              src={line.image}
              size={54}
              className={styles.thumb}
            />
          ))}
        </span>
        <span className={styles.main}>
          <span className={styles.number}>
            {t("order.number", { number: order.order_number })}
          </span>
          <span className={styles.muted}>
            {date}
            {date && lines.length > 0 && " · "}
            {lines.length > 0 && (
              <span className={styles.nowrap}>
                {t("search.productsCount", { count: lines.length })}
              </span>
            )}
          </span>
          {showCustomer && (name || phone) && (
            <span className={styles.customer}>
              {name && <span>{name}</span>}
              {phone && <span className={styles.nowrap}>{phone}</span>}
            </span>
          )}
        </span>
        <StatusBadge code={status} />
        <span className={styles.headSum}>{total}</span>
        <ChevronDown size={20} className={styles.chevron} aria-hidden="true" />
      </Head>

      <div id={contentId} className={styles.body} inert={!isOpen}>
        <div className={styles.bodyInner}>
          {wasOpen && (
            <>
              {lines.length > 0 && (
                <p className={styles.caption}>{t("guestOrder.items")}</p>
              )}
              <div className={styles.lines}>
                {lines.map((line) => (
                  <OrderLine
                    key={line.key}
                    line={line}
                    orderStatus={status}
                    onLeave={onLeave}
                  />
                ))}
              </div>

              {details.length > 0 && (
                <>
                  <p className={styles.caption}>{t("orderHistory.details")}</p>
                  <dl className={styles.details}>
                    {details.map(({ key, Icon, label, value }) => (
                      <div
                        key={key}
                        className={`${styles.detail} ${key === "address" ? styles.detailWide : ""}`}
                      >
                        <Icon size={18} aria-hidden="true" />
                        <dt>{t(label)}</dt>
                        <dd>{value}</dd>
                      </div>
                    ))}
                  </dl>
                </>
              )}

              <div className={styles.foot}>
                {orderHref && (
                  <Link
                    href={orderHref}
                    className={styles.openLink}
                    onClick={onLeave}
                  >
                    <FileText size={17} aria-hidden="true" />
                    {t("orderHistory.open")}
                  </Link>
                )}
                <p className={styles.total}>
                  {t("checkoutModal.form.total")} <strong>{total}</strong>
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </article>
  );
}
