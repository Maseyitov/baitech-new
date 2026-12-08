// Дилерская цена приходит в товаре только дилерскому аккаунту (по токену входа).
// Точное имя поля бэк ещё уточнит — проверяем возможные варианты.
const DEALER_PRICE_KEYS = [
  "dealer_price",
  "diller_price",
  "price_dealer",
  "dealerPrice",
  "wholesale_price",
  "opt_price",
];

export const getDealerPrice = (product) => {
  if (!product) return null;
  const sources = [product, product.product].filter(Boolean);
  for (const src of sources) {
    for (const key of DEALER_PRICE_KEYS) {
      const value = src[key];
      if (value === null || value === undefined || value === "") continue;
      const n = Number(value);
      if (Number.isFinite(n) && n > 0) return n;
    }
  }
  return null;
};

// Цена, по которой товар покупается: дилерская (если есть) или обычная
export const getBuyPrice = (product, fallback) => {
  const dealer = getDealerPrice(product);
  if (dealer) return dealer;
  const n = Number(product?.price ?? fallback);
  return Number.isFinite(n) ? n : 0;
};
