// Сортировка, фильтр по цене и разбивка на страницы для каталога.
// Всё считается в браузере по полному списку товаров (пулу),
// поэтому число страниц всегда точное и пустых страниц не бывает.

export const SORT_KEYS = [
  "new",
  "price_asc",
  "price_desc",
  "name_asc",
  "name_desc",
];
// «По релевантности» есть только в режиме поиска
export const RELEVANCE_SORT = "relevance";
export const DEFAULT_SORT = "new";

export const PAGE_SIZE_OPTIONS = [12, 24, 48, 96];
export const DEFAULT_PAGE_SIZE = 12;

export const VIEW_MODES = ["grid", "list", "full"];

export const isValidSort = (value, isSearch = false) =>
  SORT_KEYS.includes(value) || (isSearch && value === RELEVANCE_SORT);

export const parsePageSize = (value) => {
  const num = Number(value);
  return PAGE_SIZE_OPTIONS.includes(num) ? num : null;
};

const toPrice = (product) => {
  const raw = product?.price;
  if (raw === null || raw === undefined || raw === "") return NaN;
  return Number(raw);
};

const getName = (product, lang) =>
  String(
    product?.[`name_${lang}`] || product?.name_ru || product?.name || "",
  ).trim();

// Новые товары получают больший id, поэтому «новинки» = id по убыванию
const byNewest = (a, b) => (Number(b?.id) || 0) - (Number(a?.id) || 0);

// Товары без цены всегда в конце списка
const comparePrice = (a, b, direction) => {
  const pa = toPrice(a);
  const pb = toPrice(b);
  const aOk = Number.isFinite(pa);
  const bOk = Number.isFinite(pb);
  if (!aOk && !bOk) return 0;
  if (!aOk) return 1;
  if (!bOk) return -1;
  return (pa - pb) * direction;
};

export const sortProducts = (products, sort, lang = "ru") => {
  const list = Array.isArray(products) ? products : [];
  if (sort === RELEVANCE_SORT) return list;

  const collator = new Intl.Collator(lang === "en" ? "en" : "ru", {
    sensitivity: "base",
    numeric: true,
  });

  const compare = (a, b) => {
    switch (sort) {
      case "price_asc":
        return comparePrice(a, b, 1);
      case "price_desc":
        return comparePrice(a, b, -1);
      case "name_asc":
        return collator.compare(getName(a, lang), getName(b, lang));
      case "name_desc":
        return collator.compare(getName(b, lang), getName(a, lang));
      default:
        return 0;
    }
  };

  // По умолчанию («новинки») ★-товары из админки идут первыми, как на бэкенде;
  // выбранная покупателем сортировка по цене или названию важнее ★
  const starFirst = (a, b) =>
    sort === DEFAULT_SORT
      ? Boolean(b?.is_recommended) - Boolean(a?.is_recommended)
      : 0;

  // При равенстве — сначала новые, чтобы порядок был стабильным
  return [...list].sort(
    (a, b) => starFirst(a, b) || compare(a, b) || byNewest(a, b),
  );
};

const parsePriceBound = (value) => {
  if (value === null || value === undefined || value === "") return null;
  const num = Number(value);
  return Number.isFinite(num) ? num : null;
};

// Если фильтр по цене не задан — показываем все товары, даже без цены
export const filterByPrice = (products, minValue, maxValue) => {
  const min = parsePriceBound(minValue);
  const max = parsePriceBound(maxValue);
  const list = Array.isArray(products) ? products : [];
  if (min === null && max === null) return list;

  return list.filter((product) => {
    const price = toPrice(product);
    if (!Number.isFinite(price)) return false;
    if (min !== null && price < min) return false;
    if (max !== null && price > max) return false;
    return true;
  });
};

export const getTotalPages = (total, pageSize) =>
  Math.max(1, Math.ceil((Number(total) || 0) / pageSize));

// Номер страницы из адреса: мусор → 1, слишком большой → последняя
export const clampPage = (value, totalPages) => {
  const num = Math.floor(Number(value));
  if (!Number.isFinite(num) || num < 1) return 1;
  return Math.min(num, totalPages);
};

export const paginate = (list, page, pageSize) =>
  list.slice((page - 1) * pageSize, page * pageSize);
