"use client";
import { useTranslation } from "react-i18next";
import { orderLink } from "@/lib/cart/api/guestOrder";
import { useOrderHistory } from "@/lib/order/history";
import OrderList from "./OrderList";

export default function OrderHistory() {
  const { t } = useTranslation();
  const query = useOrderHistory();

  return (
    <OrderList
      name="history"
      query={query}
      emptyText={t("orderHistory.empty")}
      errorText={t("profile.account.error")}
      getOrderHref={orderLink}
    />
  );
}
