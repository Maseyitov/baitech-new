// Приводит «сырое» описание товара после импорта к виду как у Delta:
// убирает слово «Описание» в начале, отрезает блок характеристик
// (они уже показываются отдельно) и разбивает текст на строки-пункты.

// Где начинаются характеристики внутри описания
const SPEC_MARKERS = [
  /(^|\s)Технические\s+характеристики(\s|:|$)/i,
  /(^|\s)Характеристики(\s|:|$)/i,
  /(^|\s)Спецификац(ия|ии)(\s|:|$)/i,
  /(^|\s)Specifications?(\s|:|$)/i,
];

// «Описание» / «Описание:» в самом начале
const LEADING_TITLE = /^\s*(описание|description|сүрөттөмө)\s*[:\-–—]?\s*/i;

const MIN_WORDS_IN_LINE = 3;

function cutSpecifications(text) {
  let cutAt = text.length;
  for (const re of SPEC_MARKERS) {
    const m = re.exec(text);
    // маркер в самом начале не режем, иначе описание пропадёт целиком
    if (m && m.index > 0 && m.index < cutAt) cutAt = m.index;
  }
  return text.slice(0, cutAt).trim();
}

// Разбивка текста без переносов строк.
// Новый пункт начинается там, где после строчной буквы/цифры
// идёт слово с заглавной буквы:
//   «...транспортных средств Эффективное сжатие...»
//   «...на сеть Smart Hybrid Light - ...»  (2+ латинских слова с заглавной)
//   «...влаги: IP67 Антивандальная...»
// «питания PoE для» не режется: после PoE идёт строчное слово.
const SPLIT_RE = new RegExp(
  [
    // перед русским словом с заглавной
    /(?<=[а-яёa-z0-9)%»"+])\s+(?=[А-ЯЁ][а-яё])/.source,
    // перед латинской фразой из 2+ слов с заглавной (только после русского слова или цифры)
    /(?<=[а-яё0-9)%»"+])\s+(?=[A-Z][a-z]+[\s-]+[A-Z][a-zA-Z])/.source,
  ].join("|"),
  "g",
);

function splitBySentences(text) {
  return text.split(/(?<=[.!?;])\s+(?=[А-ЯЁA-Z0-9«"])/);
}

function mergeShortLines(lines) {
  const result = [];
  for (const line of lines) {
    const words = line.split(/\s+/).filter(Boolean).length;
    if (result.length && words < MIN_WORDS_IN_LINE) {
      result[result.length - 1] += ` ${line}`;
    } else {
      result.push(line);
    }
  }
  return result;
}

export function formatDescription(raw) {
  if (!raw || typeof raw !== "string") return [];

  let text = raw
    .replace(/<br\s*\/?>/gi, "\n")
    .replace(/<\/(p|li|div)>/gi, "\n")
    .replace(/<[^>]+>/g, "")
    .replace(/&nbsp;/g, " ")
    .replace(/\r/g, "");

  text = text.replace(LEADING_TITLE, "");
  text = cutSpecifications(text);
  if (!text) return [];

  let lines;
  if (text.includes("\n")) {
    // Бэкенд прислал переносы строк — используем их.
    // Строка с маленькой буквы — продолжение предыдущего предложения,
    // её приклеиваем обратно («...без ограничений» + «и удобно...»)
    lines = text.split("\n").reduce((acc, raw) => {
      const line = raw.trim();
      if (!line) return acc;
      if (acc.length && /^[а-яёa-z(«"]/.test(line)) {
        acc[acc.length - 1] += ` ${line}`;
      } else {
        acc.push(line);
      }
      return acc;
    }, []);
  } else {
    const sentences = splitBySentences(text);
    // Если в тексте нормальные предложения с точками — делим по ним,
    // иначе (как после импорта) — по заглавным буквам
    lines = sentences.length > 1 ? sentences : text.split(SPLIT_RE);
  }

  lines = lines
    .map((l) =>
      l
        .replace(/^[\s•·\-–—*]+/, "")
        .replace(/\s+/g, " ")
        .trim(),
    )
    .filter(Boolean);

  return mergeShortLines(lines);
}

export default formatDescription;
