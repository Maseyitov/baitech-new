"use client";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { useSearchProductsPool } from "@/lib/products/hooks/useSearchProductsPool";
import OrderRow from "./OrderRow";
import styles from "./OrderHistory.module.scss";

// Список раскрывающихся строк — общий для истории заказов и возвратов
export default function OrderList({
  query,
  emptyText,
  errorText,
  getOrderHref,
}) {
  const { t } = useTranslation();
  const {
    data: orders = [],
    isPending,
    isError,
    hasNextPage,
    isFetchingNextPage,
    fetchNextPage,
  } = query;
  // Последний заказ открыт сразу; остальные — как нажал посетитель
  const [toggled, setToggled] = useState({});
  // Админу приходят заказы всех покупателей — в строке нужно видеть, чей заказ
  const [isAdmin] = useState(() => !!localStorage.getItem("adminToken"));

  // Если бэк прислал у товара только id — название берём из списка товаров
  const needsPool = orders.some((order) =>
    order.items?.some((item) => {
      const hasId = item.product_id ?? item.product;
      return hasId && !item.product_name && !item.product?.name;
    }),
  );
  const { data: pool } = useSearchProductsPool({ enabled: needsPool });
  const productsById = useMemo(
    () => Object.fromEntries((pool || []).map((p) => [p.id, p])),
    [pool],
  );

  if (isPending)
    return (
      <div className={styles.loading}>
        <p className="loader"></p>
      </div>
    );

  if (isError && orders.length === 0)
    return <p className="profile-empty">{errorText}</p>;

  if (orders.length === 0) return <p className="profile-empty">{emptyText}</p>;

  return (
    <div className={styles.list}>
      {orders.map((order, index) => {
        const isOpen = toggled[order.id] ?? index === 0;
        return (
          <OrderRow
            key={order.id}
            order={order}
            orderHref={getOrderHref(order)}
            productsById={productsById}
            showCustomer={isAdmin}
            isOpen={isOpen}
            onToggle={() =>
              setToggled((prev) => ({ ...prev, [order.id]: !isOpen }))
            }
          />
        );
      })}

      {isError && <p className="profile-empty">{errorText}</p>}
      {hasNextPage && (
        <button
          type="button"
          className={styles.showMore}
          onClick={() => fetchNextPage()}
          disabled={isFetchingNextPage}
        >
          {isFetchingNextPage
            ? t("orderHistory.loading")
            : t("orderHistory.showMore")}
        </button>
      )}
    </div>
  );
}
