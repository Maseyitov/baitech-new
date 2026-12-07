// Разделы, которые не показываем в меню каталога.
// В самом каталоге и в поиске их товары остаются.
// 712 — «Аналоговые видеокамеры», 211 — «DVR видеорегистраторы»
const HIDDEN_IN_MENU = new Set(["712", "211"]);

export const withoutMenuHidden = (items) =>
  (items || [])
    .filter((c) => !HIDDEN_IN_MENU.has(String(c.id)))
    .map((c) =>
      c.subcategories?.length
        ? { ...c, subcategories: withoutMenuHidden(c.subcategories) }
        : c,
    );
