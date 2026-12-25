// Какие товары показать в «Рекомендациях» на главной.
// Общая логика: сервер отдаёт первый HTML, браузер обновляет данные.

import { getSectionKeyOfRoot } from "@/lib/catalog/sectionKeys";

// В разделе «Видеонаблюдение» рекомендуем только камеры, а не регистраторы,
// кронштейны и диски. Категорию ищем по id, чтобы не зависеть от её названия.
const VIDEO_MATCHERS = ["видеонаблюд", "камер", "cctv"];
const CAMERAS_CATEGORY_ID = 210; // «IP видеокамеры» (внутри все IP- и Wi-Fi-камеры)
const CAMERAS_FALLBACK_NAME = "IP видеокамеры";

const RECOMMENDED_LIMIT = 12;

const findCategoryById = (nodes, id) => {
  for (const node of nodes || []) {
    if (node.id === id) return node;
    const found = findCategoryById(node.subcategories, id);
    if (found) return found;
  }
  return null;
};

// id категории и всех её подкатегорий (у товара указана самая глубокая)
const collectIds = (node, ids = new Set()) => {
  if (!node) return ids;
  ids.add(node.id);
  for (const child of node.subcategories || []) collectIds(child, ids);
  return ids;
};

const findTopByName = (nodes, name) => {
  const contains = (node) =>
    node?.name === name || (node?.subcategories || []).some(contains);
  return (nodes || []).find(contains) || null;
};

const hasImage = (product) =>
  Boolean(product?.existing_images?.length || product?.image);

// Категория, из которой добираем товары для раздела главной
export function getRecommendCategory(categoryName, categories) {
  const lower = String(categoryName || "").toLowerCase();
  const isVideo = VIDEO_MATCHERS.some((m) => lower.includes(m));
  if (!isVideo) return categoryName || "";
  return (
    findCategoryById(categories, CAMERAS_CATEGORY_ID)?.name ||
    CAMERAS_FALLBACK_NAME
  );
}

// id всех категорий раздела главной. В «Комплектующие ПК» входят и мониторы,
// и наушники, и сеть, а не только одноимённая категория.
export const getSectionIds = (categories, categoryName) => {
  const ids = new Set();
  const root = findTopByName(categories, categoryName);
  if (!root) return ids;
  const key = getSectionKeyOfRoot(root);
  for (const node of categories) {
    if (getSectionKeyOfRoot(node) === key) collectIds(node, ids);
  }
  return ids;
};

// Сначала ★ этого раздела в порядке бэкенда, затем добивка товарами
// раздела: ★, в наличии, с фото. Скрытые и «не рекомендуемые» бэкенд
// сам не отдаёт.
export function pickRecommended({ starred, sectionIds, products }) {
  const starredHere = (starred || []).filter((p) => sectionIds.has(p.category));
  const filler = [...(products || [])].sort(
    (a, b) =>
      Boolean(b.is_recommended) - Boolean(a.is_recommended) ||
      (a.is_available === false) - (b.is_available === false) ||
      hasImage(b) - hasImage(a),
  );
  const seen = new Set();
  return [...starredHere, ...filler]
    .filter((p) => p?.id != null && !seen.has(p.id) && seen.add(p.id))
    .slice(0, RECOMMENDED_LIMIT);
}
