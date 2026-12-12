// Товары, которые продаются на метры (кабель в бухтах).
// У таких товаров цена на сайте — за 1 метр, а количество в корзине — в метрах.
// Покупатель может выбрать метры или целые бухты (бухта = 305 м и т. п.):
// бухты пересчитываются в метры, в корзину уходит число метров.

// Категории, где цена указана за метр: «Кабели UTP», «Кабели коаксиальные»
const METER_CATEGORIES = new Set([161, 163]);
// «Кабели UTP»: если длина не указана — стандартная коробка 305 м
const UTP_CATEGORY = 161;
const STANDARD_UTP_ROLL = 305;
// Больше 1000 в одной строке корзины сервер не принимает
export const MAX_LINE_QTY = 1000;

// Это не кабель на метры: патч-корды, удлинители, разъёмы и т. п.
const NOT_METER =
  /патч|patch|удлинит|разъ[её]м|соедин|коннект|переходник|балун|balun/i;
const CABLE = /кабел|cable|utp|ftp|ркк?-?75|кксв|квк|квос/i;
const PER_METER = /цена\s+за\s+1\s*м/i;
// Корзина присылает товар без категории — узнаём витую пару и коаксиал по названию
const NETWORK_CABLE = /utp|ftp|cat-?\s?5|cat-?\s?6|кат\.?\s?5|кат\.?\s?6/i;
const COAX_CABLE = /рк-?\s?75|кксв|rg-?\s?6|rg-?\s?59/i;
const PER_ROLL = /цена\s+за\s+бухт/i;
// Цена за метр не бывает больше этой (дороже — значит цена за бухту)
const MAX_METER_PRICE = 1000;

const categoryId = (product) => {
  const c = product?.category;
  if (c && typeof c === "object") return Number(c.id);
  return Number(c);
};

// Длина бухты из названия или описания: «305m», «305 м», «бухта, 200м»
const findRoll = (text) => {
  const re = /(\d{2,4})\s*(?:m|м|метр\w*)(?![a-zа-яё])/gi;
  let match;
  while ((match = re.exec(String(text || "")))) {
    const n = Number(match[1]);
    if (n >= 100 && n <= 2000) return n;
  }
  return null;
};

// null — товар продаётся штуками; иначе { roll } — на метры, roll = длина бухты или null
export const getMeterInfo = (product) => {
  if (!product) return null;
  const name = String(product.name || "");
  if (NOT_METER.test(name) || PER_ROLL.test(name)) return null;
  const price = Number(product.price);
  if (Number.isFinite(price) && price > MAX_METER_PRICE) return null;

  const roll = findRoll(name) ?? findRoll(product.description);
  const category = categoryId(product);
  const hasCategory = Number.isFinite(category) && category > 0;
  const byCategory = METER_CATEGORIES.has(category);
  const byName = PER_METER.test(name);
  const byGuess = CABLE.test(name) && roll !== null && price > 0;
  const isNetwork = CABLE.test(name) && NETWORK_CABLE.test(name);
  const byCableName =
    !hasCategory &&
    price > 0 &&
    (isNetwork || (CABLE.test(name) && COAX_CABLE.test(name)));
  if (!byCategory && !byName && !byGuess && !byCableName) return null;
  const isUtp = hasCategory ? category === UTP_CATEGORY : isNetwork;
  return { roll: roll ?? (isUtp ? STANDARD_UTP_ROLL : null) };
};

export const isMeterProduct = (product) => getMeterInfo(product) !== null;

// Длина бухты, которую можно положить в корзину одной строкой (или null)
export const getCartRoll = (product) => {
  const roll = getMeterInfo(product)?.roll;
  return roll && roll <= MAX_LINE_QTY ? roll : null;
};

// Сколько класть в корзину с карточки каталога: кабель — сразу бухту, остальное — 1 шт
export const getStartQty = (product) => getCartRoll(product) ?? 1;
