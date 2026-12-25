// Ссылки старого сайта, которые ещё лежат в Google:
//   /videoregistrator-dvr-hikvision-ids-7208huhi-m1-s-acusense-286
//   /kupolnye-ip-kamery/ip-kamera-bullet-hikvision-ds-2cd2t45g0p-i-4mp-…-179
//   /index.php?route=product/search&tag=…
// Номера в конце — от старой базы, с новыми не совпадают, поэтому товар
// ищем по модели из адреса и сверяем с названием.
import { unstable_cache } from "next/cache";
import { getServerJSON } from "@/lib/api/server";
import { categoryHref, productHref } from "@/lib/catalog/links";

const TRANSLIT = {
  а: "a", б: "b", в: "v", г: "g", д: "d", е: "e", ё: "e", ж: "zh", з: "z",
  и: "i", й: "y", к: "k", л: "l", м: "m", н: "n", о: "o", п: "p", р: "r",
  с: "s", т: "t", у: "u", ф: "f", х: "h", ц: "c", ч: "ch", ш: "sh", щ: "sch",
  ъ: "", ы: "y", ь: "", э: "e", ю: "yu", я: "ya",
};

const tokensOf = (text) =>
  String(text || "")
    .toLowerCase()
    .replace(/[а-яё]/g, (ch) => TRANSLIT[ch] ?? ch)
    .split(/[^a-z0-9]+/)
    .filter(Boolean);

// Размеры и мощности — не модель: 4mp, 30m, ip67, 1920x1080, 256gb
const SPEC =
  /^(\d+(mp|mm|m|w|v|a|ah|gb|tb|mb|g|p|ch|port|hz|k|nm|sm|kg|x\d+)|ip\d+|h26\d|\d+x\d+(x\d+)*|usb\d|cat\d\w?|ddr\d)$/;

const isModel = (t) =>
  t.length >= 4 && /[a-z]/.test(t) && /\d/.test(t) && !SPEC.test(t);

// Раздел каталога по словам из адреса, если самого товара больше нет
const SECTIONS = [
  [/videoregistrator|registrator|dvr|nvr/, "Видеонаблюдение"],
  [/kamer[ay]|videonablyud/, "IP видеокамеры"],
  [/domofon|skud|turniket|zamok|kontroller|schityvatel/, "Системы доступа СКУД и Домофоны"],
  [/kommutator|switch/, "Сетевые коммутаторы"],
  [/router|marshrutizator|tochka-dostupa/, "Сетевое оборудование"],
  [/kabel|shnur|patch-kord/, "Кабели и шнуры"],
  [/signalizac|datchik|izveschatel/, "Охранно-Пожарное Оборудование"],
  [/videokart|processor|materinsk|operativn/, "Комплектующие ПК"],
  [/klaviatur|mysh|naushnik|monitor/, "Компьютерная периферия"],
];

const search = unstable_cache(
  async (query) => {
    const data = await getServerJSON(
      `/products/products/search/?q=${encodeURIComponent(query)}`,
      { revalidate: 0, timeout: 8000 },
    );
    if (data === null) throw new Error("Поиск бэкенда не ответил");
    return (data.results || []).map((p) => ({ id: p.id, slug: p.slug, name: p.name }));
  },
  ["old-links-search-v2"],
  { revalidate: 24 * 3600 },
);

// Самый похожий товар: модель обязана совпасть, дальше — доля общих слов
function bestMatch(products, slugTokens, model) {
  const wanted = new Set(slugTokens);
  let best = null;
  for (const p of products) {
    const own = new Set(tokensOf(p.name));
    if (!own.has(model)) continue;
    const common = [...wanted].filter((t) => own.has(t)).length;
    const score = common / (wanted.size + own.size - common);
    if (!best || score > best.score) best = { product: p, score };
  }
  return best;
}

// Возвращает новый адрес или null (тогда — обычная 404)
export async function resolveOldLink(segments, searchParams = {}) {
  const last = segments[segments.length - 1] || "";

  if (last === "index.php") {
    const text = searchParams.search || searchParams.tag;
    return typeof text === "string" && text.trim()
      ? `/catalog/?query=${encodeURIComponent(text.trim())}`
      : "/catalog/";
  }

  // Старые товары: латиница через дефис и номер в конце
  const product = last.match(/^([a-z0-9]+(?:-[a-z0-9]+)+)-\d+$/);
  if (!product || segments.length > 3) return null;

  const tokens = tokensOf(product[1]);
  // Самая длинная модель — самая точная; больше двух запросов не делаем
  const models = tokens
    .filter(isModel)
    .sort((a, b) => b.length - a.length)
    .slice(0, 2);
  for (const model of models) {
    const match = bestMatch(await search(model).catch(() => []), tokens, model);
    if (match) return productHref(match.product);
  }

  const section = SECTIONS.find(([re]) => re.test(segments.join("/")));
  return section ? categoryHref(section[1]) : null;
}
