// Лёгкий список всех товаров для каталога и поиска, собранный на сервере Next.
// Бэк отдаёт товары по 60 штук с полными описаниями: браузеру нужно ~50
// запросов и больше 10 секунд. Собираем один раз на всех и держим в памяти.
import { promisify } from "node:util";
import { gzip } from "node:zlib";
import { getServerJSON } from "@/lib/api/server";

const PAGE_URL = "/products/products/search/";
const CONCURRENCY = 6;
const FRESH_MS = 10 * 60 * 1000; // старше — отдаём и обновляем в фоне
const MAX_AGE_MS = 60 * 60 * 1000; // старше — ждём свежий, чтобы не показать старые цены
const DESCRIPTION_LIMIT = 300; // на карточке видны две строки

const gzipAsync = promisify(gzip);

const LANGS = ["ru", "ky", "en"];
export const poolLang = (value) => (LANGS.includes(value) ? value : "ru");

const FIELDS = [
  "id",
  "slug",
  "name",
  "name_ru",
  "name_ky",
  "name_en",
  "article",
  "price",
  "discount",
  "bonus",
  "bonus_price",
  "brand",
  "category",
  "is_available",
  "is_recommended",
  "unit",
  "roll_length",
  "max_quantity",
  "attributes",
];

const clip = (text) => String(text || "").trim().slice(0, DESCRIPTION_LIMIT);

const slim = (p) => {
  const item = {};
  for (const key of FIELDS) item[key] = p[key];
  item.image = p.existing_images?.[0]?.image || null;
  item.descriptions = Object.fromEntries(
    LANGS.map((lang) => [
      lang,
      // Порядок как в localize(): нужный язык → русский → основное поле
      clip(p[`description_${lang}`] ?? p.description_ru ?? p.description),
    ]),
  );
  return item;
};

async function loadPage(page) {
  const path = `${PAGE_URL}?page=${page}&page_size=500`;
  const options = { revalidate: 0, timeout: 15000 };
  const data =
    (await getServerJSON(path, options)) ?? (await getServerJSON(path, options));
  // Неполный список не сохраняем: пропавшие товары исчезли бы из каталога
  if (!Array.isArray(data?.results)) throw new Error(`Нет страницы ${page}`);
  return data;
}

async function loadAll() {
  const first = await loadPage(1);
  const size = first.results.length;
  if (!size) throw new Error("Пустой список товаров");
  const total = first.next ? Math.ceil(first.count / size) : 1;
  const pages = [first.results.map(slim)];
  let next = 2;
  const worker = async () => {
    while (next <= total) {
      const page = next++;
      pages[page - 1] = (await loadPage(page)).results.map(slim);
    }
  };
  await Promise.all(Array.from({ length: CONCURRENCY }, worker));
  return pages.flat();
}

let saved = null; // { at, items, bodies: { ru, ky, en } }
let loading = null; // один сбор на всех, даже если пришло сто покупателей

function refresh() {
  loading ??= loadAll()
    .then((items) => {
      saved = { at: Date.now(), items, bodies: {} };
    })
    .finally(() => {
      loading = null;
    });
  return loading;
}

// Готовый сжатый (gzip) JSON на нужном языке: 3 МБ превращаются в ~0,4; ошибка — если бэкенд не ответил
export async function getPoolGzip(lang) {
  const age = saved ? Date.now() - saved.at : Infinity;
  if (age > MAX_AGE_MS) await refresh();
  else if (age > FRESH_MS) refresh().catch(() => {});

  const { items, bodies } = saved;
  bodies[lang] ??= gzipAsync(
    JSON.stringify(
      items.map(({ descriptions, ...item }) => ({
        ...item,
        description: descriptions[lang],
      })),
    ),
  );
  return bodies[lang];
}
