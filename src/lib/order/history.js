// История заказов и возвраты в личном кабинете: загрузка по страницам и разбор полей
"use client";
import { useInfiniteQuery } from "@tanstack/react-query";
import { $api } from "@/lib/api/client";
import { getAccountKey } from "@/lib/api/session";
import { getUnit } from "@/lib/cart/api/guestOrder";

// Адрес следующей страницы бэк отдаёт целиком — берём из него только параметры
const nextParams = (data) => {
  const query = String(data?.next || "").split("?")[1];
  return query ? Object.fromEntries(new URLSearchParams(query)) : undefined;
};

const usePagedOrders = (name, url) =>
  useInfiniteQuery({
    queryKey: ["orders", name, getAccountKey()],
    queryFn: async ({ pageParam }) => {
      const { data } = await $api.get(url, { params: pageParam });
      return data;
    },
    // Повторный заход показывает список сразу из кэша, без загрузки
    staleTime: 60 * 1000,
    gcTime: 30 * 60 * 1000,
    initialPageParam: {},
    getNextPageParam: nextParams,
    select: ({ pages }) => {
      // Пока листали, мог прийти новый заказ — тогда строки сдвигаются и повторяются
      const byId = new Map();
      pages
        .flatMap((page) => (Array.isArray(page) ? page : page?.results || []))
        .forEach((order) => byId.set(order.id, order));
      return [...byId.values()];
    },
  });

export const useOrderHistory = () =>
  usePagedOrders("history", "/ordering/orders/");

export const useReturns = () =>
  usePagedOrders("returns", "/api/returns/requests/");

const toNumber = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

// Товар заказа в одном виде. Бэк может прислать товар объектом или только его id,
// а название — в самой строке; чего нет, берём из списка товаров поиска.
export const getOrderLine = (item, order, productsById = {}) => {
  const product =
    item.product && typeof item.product === "object" ? item.product : {};
  const id =
    product.id ??
    item.product_id ??
    (typeof item.product === "object" ? null : item.product);
  const known = productsById[id] || {};
  const qty = toNumber(item.quantity);
  const price = toNumber(item.price ?? product.price);
  // price — за 1 шт. Если с ценами за штуку итог не сходится, а с ценами
  // за строку сходится — значит, бэк прислал сумму строки
  const lines = order?.items || [];
  const total = toNumber(order?.total_price);
  const sumOf = (get) => lines.reduce((sum, line) => sum + get(line), 0);
  const isLineSum =
    total > 0 &&
    Math.abs(sumOf((l) => toNumber(l.price) * toNumber(l.quantity)) - total) >
      1 &&
    Math.abs(sumOf((l) => toNumber(l.price)) - total) <= 1;
  const unitPrice = isLineSum && qty > 0 ? price / qty : price;

  return {
    id,
    slug: item.slug || item.product_slug || product.slug || known.slug,
    name: item.product_name || product.name || item.name || known.name || "",
    // Поле товара есть, но пустое — товар удалён с сайта
    isRemoved: id == null && "product" in item,
    article:
      item.article || item.product_article || product.article || known.article,
    image:
      item.img ||
      item.image ||
      item.product_image ||
      product.existing_images?.[0]?.image ||
      product.image ||
      known.image,
    unit: getUnit(item, product),
    qty,
    price: unitPrice,
    sum: toNumber(item.total_price ?? unitPrice * qty),
    status: item.status?.name || "",
  };
};
