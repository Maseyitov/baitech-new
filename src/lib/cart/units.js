// Товары, которые продаются на метры (кабель в бухтах).
// У таких товаров цена на сайте — за 1 метр, а количество в корзине — в метрах.
// Покупатель может выбрать метры или целые бухты (бухта = 305 м и т. п.):
// бухты пересчитываются в метры, в корзину уходит число метров.

// Категории, где цена указана за метр: «Кабели UTP», «Кабели коаксиальные»
const METER_CATEGORIES = new Set([161, 163]);

// Это не кабель на метры: патч-корды, удлинители, разъёмы и т. п.
const NOT_METER = /патч|patch|удлинит|разъ[её]м|соедин|коннект|переходник|балун|balun/i;
const CABLE = /кабел|cable|utp|ftp|ркк?-?75|кксв|квк|квос/i;
const PER_METER = /цена\s+за\s+1\s*м/i;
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
  const byCategory = METER_CATEGORIES.has(categoryId(product));
  const byName = PER_METER.test(name);
  const byGuess = CABLE.test(name) && roll !== null && price > 0;
  if (!byCategory && !byName && !byGuess) return null;
  return { roll };
};

export const isMeterProduct = (product) => getMeterInfo(product) !== null;
