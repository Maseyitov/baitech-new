// Переводные поля бэка (title_ru, title_ky, …) → одно поле на нужном языке.
// Общая логика для браузера (client.js) и сервера (lib/seo/serverData.js).
export function localize(value, lang = "ru", mapValue = (v) => v) {
  if (Array.isArray(value)) return value.map((v) => localize(v, lang, mapValue));
  if (value && typeof value === "object") {
    const result = {};
    for (const key in value) {
      if (key.endsWith("_ru") || key.endsWith("_en") || key.endsWith("_ky"))
        continue;

      // name не трогаем — берём как есть
      if (key === "name") {
        result[key] = value[key];
        continue;
      }

      const translated =
        value[`${key}_${lang}`] ?? value[`${key}_ru`] ?? value[key];
      result[key] = localize(translated, lang, mapValue);
    }
    return result;
  }
  return mapValue(value);
}
