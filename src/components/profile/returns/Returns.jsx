"use client";
import { useTranslation } from "react-i18next";
import { orderLink } from "@/lib/cart/api/guestOrder";
import { useReturns } from "@/lib/order/history";
import OrderList from "../order-history/OrderList";

// id возврата — не id заказа: ссылка на заказ есть, только если бэк прислал order_id
const getOrderHref = (item) =>
  item.order_id ? orderLink({ id: item.order_id }) : null;

export function Returns() {
  const { t } = useTranslation();
  const query = useReturns();

  return (
    <OrderList
      name="returns"
      query={query}
      emptyText={t("returns.empty")}
      errorText={t("returns.error")}
      getOrderHref={getOrderHref}
    />
  );
}
