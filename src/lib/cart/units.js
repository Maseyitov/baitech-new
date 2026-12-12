// Единицы продажи товара — приходят с бэкенда в каждом товаре:
//   unit         — "m" (продаётся на метры, цена за 1 м) или "pcs" (штуки)
//   roll_length  — длина бухты в метрах (305, 200…) или null
//   max_quantity — сколько можно положить в одну строку корзины
// У кабеля количество в корзине — в метрах; бухты пересчитываются в метры.

// Если бэк не прислал max_quantity — прежний лимит сервера
export const DEFAULT_MAX_QTY = 1000;

const positive = (value) => {
  const n = Number(value);
  return Number.isFinite(n) && n > 0 ? n : null;
};

// Товар корзины приходит как { product: {...} } — берём сам товар
const source = (product) => product?.product ?? product;

// Продаётся ли товар на метры
export const isMeterProduct = (product) =>
  String(source(product)?.unit || "").toLowerCase() === "m";

// null — штуки; { roll } — на метры, roll = длина бухты или null
export const getMeterInfo = (product) => {
  if (!isMeterProduct(product)) return null;
  return { roll: positive(source(product)?.roll_length) };
};

// Максимум в одной строке корзины (метры или штуки)
export const getMaxQty = (product) =>
  positive(source(product)?.max_quantity) ?? DEFAULT_MAX_QTY;

// Длина бухты, которую можно положить в корзину одной строкой (или null)
export const getCartRoll = (product) => {
  const roll = getMeterInfo(product)?.roll;
  return roll && roll <= getMaxQty(product) ? roll : null;
};

// Сколько класть в корзину с карточки каталога: кабель — сразу бухту, остальное — 1 шт
export const getStartQty = (product) => getCartRoll(product) ?? 1;
