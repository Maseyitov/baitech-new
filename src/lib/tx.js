// Текст сразу на трёх языках. Нужен там, где тексты пишет сам сайт, а не админка:
// страница на сервере передаёт все переводы, а блок в браузере берёт нужный.
export const tx = (ru, en, ky) => ({ ru, en, ky });

// Обычная строка возвращается как есть; если перевода нет — русский текст
export const pick = (value, lang) =>
  value && typeof value === "object" && "ru" in value
    ? value[lang] || value.ru
    : value;

export const toRu = (value) => pick(value, "ru");
