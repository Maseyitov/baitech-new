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

// Бэк иногда ошибается в единицах (патчкорд «5м» помечен как «на метры»),
// поэтому на метры продаём только то, что по названию — кабель с катушки/бухты.
const nameOf = (product) =>
  String(
    source(product)?.name_ru || source(product)?.name || "",
  ).toLowerCase();

// Кабель, который режут на метры
const BULK_CABLE = /кабел|cable|\butp\b|\bftp\b|\bstp\b|кввк|ксвпп|квк|кбвк|рк-|rg-?\d|\bpfm\d/i;
// Готовые изделия фиксированной длины — всегда штуки
const FIXED_ITEM =
  /патч|patch|шнур|\bcord\b|переходник|удлинит|адаптер|разъ[её]м|коннектор|джек|\bhdmi\b|\busb\b|\bvga\b|\bdvi\b|displayport|зарядн/i;

// Длины из названия: «305m», «1000м», «5 м», «1,5m» (но не «0,5мм»)
const lengthsInName = (name) =>
  [...name.matchAll(/(\d+(?:[.,]\d+)?)\s*(?:м|m)(?![мm\p{L}])/giu)].map((m) =>
    Number(m[1].replace(",", ".")),
  );

// Самая длинная длина из названия, похожая на бухту (от 50 м)
const rollFromName = (name) => {
  const longest = Math.max(0, ...lengthsInName(name));
  return longest >= 50 ? longest : null;
};

// Продаётся ли товар на метры: бэк сказал «m» И по названию это кабель
// с бухты, а не готовый шнур/патчкорд с длиной до 50 м
// В названии прямо сказано, что цена за метр: «(Цена за 1 м.)»
const PRICE_PER_METER = /цена\s+за\s+(?:1\s*)?(?:м|метр)(?![\p{L}])/iu;

export const isMeterProduct = (product) => {
  const name = nameOf(product);
  const unit = String(source(product)?.unit || "").toLowerCase();
  // Бэк пометил штуками, но цена в названии за метр — продаём на метры,
  // сумма «цена × метры» при этом верная
  if (unit !== "m") return PRICE_PER_METER.test(name) && BULK_CABLE.test(name);
  if (!name) return true;
  if (FIXED_ITEM.test(name)) return false;
  if (!BULK_CABLE.test(name)) return false;
  const lengths = lengthsInName(name);
  if (lengths.length && Math.max(...lengths) < 50) return false;
  return true;
};

// null — штуки; { roll } — на метры, roll = длина бухты или null.
// Если бэк не указал бухту, берём её из названия («305m», «бухта 200м»).
export const getMeterInfo = (product) => {
  if (!isMeterProduct(product)) return null;
  return {
    roll:
      positive(source(product)?.roll_length) ?? rollFromName(nameOf(product)),
  };
};

// Оптический кабель с бухтой (GYXTC8S, GYTA53…): по метрам от 50 м до
// одной бухты, меньше 50 м не режем. Дроп-кабели без бухты — от 1 м.
const OPTICAL = /оптич|optic|\bgy[a-z]{2}|\bgj[a-z]{2}|fttx/i;
const OPTICAL_MIN_METERS = 50;
const isOpticalRoll = (product) =>
  OPTICAL.test(nameOf(product)) && !!getMeterInfo(product)?.roll;

// Минимум в одной строке: с бэка (min_quantity) или 50 м у оптики с бухтой
export const getMinQty = (product) => {
  const fromBackend = positive(source(product)?.min_quantity);
  if (fromBackend && isMeterProduct(product)) return fromBackend;
  return isOpticalRoll(product) ? OPTICAL_MIN_METERS : 1;
};

// Максимум в одной строке корзины (метры или штуки)
export const getMaxQty = (product) =>
  positive(source(product)?.max_quantity) ?? DEFAULT_MAX_QTY;

// Длина бухты, которую можно положить в корзину одной строкой (или null)
export const getCartRoll = (product) => {
  const roll = getMeterInfo(product)?.roll;
  return roll && roll <= getMaxQty(product) ? roll : null;
};

// Максимум «по метрам» (не бухтами): у оптики — до одной бухты
export const getMeterMax = (product) => {
  const max = getMaxQty(product);
  return isOpticalRoll(product)
    ? Math.min(max, getMeterInfo(product).roll)
    : max;
};

// Сколько класть в корзину с карточки каталога: кабель — сразу бухту,
// остальное — минимум (1 шт / 1 м, у оптики без бухты в корзине — 50 м)
export const getStartQty = (product) =>
  getCartRoll(product) ?? getMinQty(product);
