// Заголовок и описание товара для Google. Бэкенд обрезает длинные названия,
// и из заголовка пропадает «купить в Бишкеке», а в описание попадают
// заголовки из карточки («Описание», «Характеристики»).
const SUFFIX = " — купить в Бишкеке";
const MAX_NAME = 72;

const clean = (text) => String(text || "").replace(/\s+/g, " ").trim();

// Обрезаем по целому слову, без незакрытой скобки и знаков на конце
function shortName(name) {
  const full = clean(name);
  if (full.length <= MAX_NAME) return full;
  let cut = full.slice(0, MAX_NAME + 1);
  cut = cut.slice(0, Math.max(cut.lastIndexOf(" "), 0)) || full.slice(0, MAX_NAME);
  const open = cut.lastIndexOf("(");
  if (open > 20 && !cut.includes(")", open)) cut = cut.slice(0, open);
  // Название не должно кончаться на «…, дверь из» или «… для»
  return cut
    .replace(/[\s,.;:/(+–—-]+$/, "")
    .replace(/(\s+(из|с|со|для|и|на|в|от|до|без|к|по|под))+$/i, "");
}

export function productTitle(seo) {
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
