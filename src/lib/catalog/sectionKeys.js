// Слова для определения раздела (те же, что в меню)
const SECTION_MATCHERS = {
  videoSurveillance: [
    "видеонаблюд",
    "камер",
    "video surveillance",
    "cctv",
    "видеокөз",
  ],
  pcComponents: [
    "компьютер",
    "комплектующ",
    "pc component",
    "hardware",
    "компьютердик",
  ],
};

export const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .trim();

// Корневые категории раздела «Видеонаблюдение». По id, чтобы не зависеть от
// языка и названий. Все остальные категории — раздел «Комплектующие ПК»,
// поэтому любой товар всегда попадает в один из двух разделов.
const VIDEO_ROOT_IDS = new Set([
  209, // Видеонаблюдение
  151, // Проектное оборудование
  259, // Системы доступа СКУД и Домофоны
  75, // Охранно-Пожарное Оборудование
  152, // Сетевые коммутаторы
  59, // Источники питания
  153, // Кабели и шнуры
  154, // Программное обеспечение
  155, // Звуковое оборудование
]);

export const getSectionKeyOfRoot = (root) =>
  VIDEO_ROOT_IDS.has(root?.id) ||
  getSectionKeyByName(root?.name) === "videoSurveillance"
    ? "videoSurveillance"
    : "pcComponents";

export const getSectionKeyByName = (name) => {
  const n = normalize(name);
  return Object.keys(SECTION_MATCHERS).find((key) =>
    SECTION_MATCHERS[key].some((word) => n.includes(word)),
  );
};
