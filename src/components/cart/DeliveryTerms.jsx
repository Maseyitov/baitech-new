"use client";
import { useTranslation } from "react-i18next";
import { Map, MapPin, Truck } from "lucide-react";
import styles from "./CheckoutModal.module.scss";

const TERMS = [
  { key: "cityFree", Icon: MapPin, isFree: true },
  { key: "cityPaid", Icon: MapPin },
  { key: "regions", Icon: Map },
];

// Условия доставки в оформлении заказа. Стоимость и отправку ведёт менеджер
export default function DeliveryTerms() {
  const { t } = useTranslation();

  return (
    <div className={styles.terms}>
      <ul>
        {TERMS.map(({ key, Icon, isFree }) => (
          <li key={key}>
            <Icon size={17} aria-hidden="true" />
            <span>{t(`checkoutModal.form.deliveryTerms.${key}`)}</span>
            <b className={isFree ? styles.termsFree : ""}>
              {t(
                `checkoutModal.form.deliveryTerms.${isFree ? "free" : "paid"}`,
              )}
            </b>
          </li>
        ))}
      </ul>
      <p>
        <Truck size={16} aria-hidden="true" />
        {t("checkoutModal.form.deliveryTerms.note")}
      </p>
    </div>
  );
}
