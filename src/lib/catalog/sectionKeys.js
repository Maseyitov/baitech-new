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

export const getSectionKeyByName = (name) => {
  const n = normalize(name);
  return Object.keys(SECTION_MATCHERS).find((key) =>
    SECTION_MATCHERS[key].some((word) => n.includes(word)),
  );
};
