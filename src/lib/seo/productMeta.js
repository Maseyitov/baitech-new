// Заголовок и описание товара для Google. Бэкенд обрезает длинные названия,
// и из заголовка пропадает «купить в Бишкеке», а в описание попадают
// заголовки из карточки («Описание», «Характеристики»).
const SUFFIX = " — купить в Бишкеке";
const MAX_NAME = 72;
const MAX_TAIL = 30;
const MAX_FULL_NAME = 90;

const clean = (text) => String(text || "").replace(/\s+/g, " ").trim();

// Обрезаем по целому слову, без незакрытой скобки и знаков на конце
function shortName(name, max = MAX_NAME) {
  const full = clean(name);
  if (full.length <= max) return full;
  let cut = full.slice(0, max + 1);
  // «…DH-IPC-B1E20-А(2MP/2.8mm/…» — длинное слово режем по «(», «/» или запятой,
  // иначе из заголовка пропала бы модель
  const bySpace = cut.lastIndexOf(" ");
  const bySign = Math.max(...["(", "/", ","].map((c) => cut.lastIndexOf(c)));
  const end = bySpace < max * 0.7 ? Math.max(bySpace, bySign) : bySpace;
  cut = cut.slice(0, Math.max(end, 0)) || full.slice(0, max);
  const open = cut.lastIndexOf("(");
  if (open > 20 && !cut.includes(")", open)) cut = cut.slice(0, open);
  // Название не должно кончаться на «…, дверь из» или «… для»
  return cut
    .replace(/[\s,.;:/(+–—-]+$/, "")
    .replace(/(\s+(из|с|со|для|и|на|в|от|до|без|к|по|под))+$/i, "");
}

function withoutBrackets(name) {
  let text = clean(name);
  // по кругу — из-за вложенных скобок: «(RMS 42W (21Wx2)/2xRCA)»
  for (let prev = ""; prev !== text; ) {
    prev = text;
    text = text.replace(/\([^()]*\)|\[[^[\]]*\]/g, " ");
  }
  return clean(text).replace(/\s+([,.;:])/g, "$1");
}

// Слова, которых нет у остальных товаров группы: цвет, модель, длина
function ownWords(name, others) {
  const other = others.map((n) => clean(n).toLowerCase().split(" "));
  const words = clean(name)
    .split(" ")
    .filter((w) => !other.every((list) => list.includes(w.toLowerCase())))
    .join(" ")
    .replace(/^[\s,.;:/]+|[\s,.;:/]+$/g, "")
    .replace(/^\(([^()]*)\)$/, "$1");
  return /[()[\]]/.test(words) ? "" : words;
}

// Названия для товаров, у которых заголовок после обрезки совпал бы с другим
// товаром: { id: название }. Берём первое, что отличает товар от похожих:
// полное название без скобок, обрезанное название с отличием или с артикулом
export function getDistinctNames(products) {
  const groups = new Map();
  for (const p of products) {
    const key = shortName(p.name).toLowerCase();
    groups.set(key, [...(groups.get(key) || []), p]);
  }
  const names = {};
  for (const [key, items] of groups) {
    if (!key || items.length < 2) continue;
    const isUnique = (get, p) =>
      items.every((x) => x === p || get(x).toLowerCase() !== get(p).toLowerCase());
    const full = (p) => withoutBrackets(p.name);
    const own = (p) =>
      ownWords(p.name, items.filter((x) => x !== p).map((x) => x.name));
    for (const p of items) {
      if (full(p).length <= MAX_FULL_NAME && isUnique(full, p)) {
        names[p.id] = full(p);
        continue;
      }
      const words = own(p);
      const tail =
        words && words.length <= MAX_TAIL && isUnique(own, p)
          ? words
          : `арт. ${p.article}`;
      names[p.id] = `${shortName(p.name, MAX_NAME - tail.length - 2)}, ${tail}`;
    }
  }
  return names;
}

export function productTitle(seo, distinctName) {
  if (distinctName) return `${distinctName}${SUFFIX}`;
  const title = clean(seo.title);
  if (!/(…|\.\.\.)$/.test(title) || !seo.h1) return title;
  return `${shortName(seo.h1)}${SUFFIX}`;
}

export const productDescription = (seo) =>
  clean(
    clean(seo.description)
      .replace(/(в наличии\.|под заказ\.) (?:(?:Описание|Характеристики)[:.]? )+/, "$1 ")
      .replace(/\s+([:,.;])/g, "$1")
      .replace(/…{2,}/g, "…"),
  );
