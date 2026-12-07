// Чистка дерева категорий на фронте
// Временная мера, пока бэк не исправит данные после импорта.
//
// Что делает (данные на сервере НЕ меняются):
//  1. Переносит «выпавшие» корневые категории внутрь нужного родителя:
//     «Мониторы (Видеонаблюдение)» → внутрь «Видеонаблюдение».
//  2. Убирает из названий дописанных родителей и «(delta) 2»:
//     «Dahua игровые (Dahua (Мониторы (delta) 2)) (Dahua)» → «Dahua игровые».
//     Обычные скобки остаются: «Аккумуляторы (АКБ)», «Сетевые кабели LAN (Патч корды)».
//  3. Если передать productCounts — скрывает пустые категории и пустые дубли.
//
// У каждой категории:
//  - name        — НАСТОЯЩЕЕ название. Его отправляем на бэк (?category=…).
//  - displayName — чистое название. Его показываем пользователю.

const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\s+/g, " ")
    .trim();

// «Название (что-то (вложенное (любой глубины)))» → { base: "Название", inner: "что-то (…)" }
// Скобки считаем вручную — регулярка не умеет любую глубину вложенности
const splitTrailingGroup = (value) => {
  const text = String(value || "").trimEnd();
  if (!text.endsWith(")")) return null;
  let depth = 0;
  for (let i = text.length - 1; i >= 0; i--) {
    if (text[i] === ")") depth++;
    else if (text[i] === "(") {
      depth--;
      if (depth === 0) {
        const base = text.slice(0, i).trim();
        return base ? { base, inner: text.slice(i + 1, -1) } : null;
      }
    }
  }
  return null;
};

// Содержимое скобок без вложенных скобок: «Мониторы (delta) 2» → «мониторы 2» → «мониторы»
const cleanInner = (inner) => {
  let text = String(inner || "");
  let prev;
  do {
    prev = text;
    text = text.replace(/\([^()]*\)/g, " ");
  } while (text !== prev);
  return normalize(text.replace(/\s\d+\s*$/, ""));
};

// Убираем хвостовые скобки, если в них имя предка или «delta»
const cleanName = (name, ancestorNames) => {
  let result = String(name || "").trim();
  for (let guard = 0; guard < 6; guard++) {
    const group = splitTrailingGroup(result);
    if (!group) break;
    const { base, inner } = group;
    const innerNorm = cleanInner(inner);
    const isJunk =
      /delta/i.test(inner) ||
      ancestorNames.has(innerNorm) ||
      innerNorm === normalize(base);
    if (!isJunk) break;
    result = base.trim();
  }
  return result;
};

const cloneTree = (items, parent = null) =>
  (items || []).map((item) => ({
    ...item,
    parent,
    subcategories: cloneTree(item.subcategories, item.id),
  }));

/**
 * @param rawRoots     — массив корневых категорий с бэка (results)
 * @param productCounts — необязательно: { [categoryId]: число товаров }
 *                        (без учёта подкатегорий — их сумму посчитаем сами)
 * @returns чистое дерево того же формата + displayName и productCount
 */
export const buildCleanCategoryTree = (rawRoots, { productCounts } = {}) => {
  let roots = cloneTree(Array.isArray(rawRoots) ? rawRoots : []);

  // 1. Выпавшие корневые: «X (Имя другой корневой)» → переносим внутрь той
  const rootByName = new Map(roots.map((r) => [normalize(r.name), r]));
  const moved = new Set();
  roots.forEach((root) => {
    const group = splitTrailingGroup(root.name);
    if (!group) return;
    const target = rootByName.get(normalize(group.inner));
    if (!target || target === root) return;
    root.parent = target.id;
    target.subcategories = [...target.subcategories, root];
    moved.add(root);
  });
  roots = roots.filter((root) => !moved.has(root));

  // 2. Чистые названия (идём сверху вниз, знаем всех предков)
  const applyNames = (nodes, ancestorNames) => {
    nodes.forEach((node) => {
      node.displayName = cleanName(node.name, ancestorNames);
      const next = new Set(ancestorNames);
      next.add(normalize(node.name));
      next.add(normalize(node.displayName));
      applyNames(node.subcategories, next);
    });
  };
  applyNames(roots, new Set());

  const hasCounts = productCounts && typeof productCounts === "object";
  const applyCounts = (nodes) =>
    nodes.forEach((node) => {
      applyCounts(node.subcategories);
      const own = hasCounts ? Number(productCounts[node.id]) || 0 : null;
      const counted = hasCounts
        ? own +
          node.subcategories.reduce((sum, c) => sum + (c.productCount || 0), 0)
        : null;
      // Общие категории («Цилиндрические IP-камеры») бэк наполняет товарами
      // из брендовых подкатегорий, поэтому учитываем и его счётчик
      const fromBackend = Number(node.product_count) || 0;
      node.productCount = hasCounts ? Math.max(counted, fromBackend) : null;
    });
  applyCounts(roots);

  // 4. Скрываем пустые (только если счётчики уже есть),
  //    а среди одноимённых соседей оставляем непустые
  const prune = (nodes) => {
    let list = nodes.map((node) => ({
      ...node,
      subcategories: prune(node.subcategories),
    }));

    if (hasCounts) list = list.filter((node) => node.productCount > 0);

    const byName = new Map();
    list.forEach((node) => {
      const key = normalize(node.displayName);
      byName.set(key, [...(byName.get(key) || []), node]);
    });
    byName.forEach((group) => {
      if (group.length < 2) return;
      // Оба непустые — склеить нельзя (бэк фильтрует по одному названию),
      // поэтому второму возвращаем исходное имя, чтобы их можно было различить
      group.slice(1).forEach((node) => {
        node.displayName = node.name;
      });
    });

    return list;
  };

  return prune(roots);
};

// Счётчики товаров по id категории из любого списка товаров
export const countProductsByCategory = (products) => {
  const counts = {};
  (products || []).forEach((product) => {
    const id =
      product?.category && typeof product.category === "object"
        ? product.category.id
        : product?.category;
    if (id == null) return;
    counts[id] = (counts[id] || 0) + 1;
  });
  return counts;
};

// Плоский список: удобно искать категорию по настоящему name
export const flattenCategoryTree = (nodes, depth = 0, acc = []) => {
  (nodes || []).forEach((node) => {
    acc.push({ ...node, depth });
    flattenCategoryTree(node.subcategories, depth + 1, acc);
  });
  return acc;
};

// Путь от корня до категории по настоящему name: для хлебных крошек
export const findCategoryTrail = (nodes, name, trail = []) => {
  for (const node of nodes || []) {
    const next = [...trail, node];
    if (node.name === name) return next;
    const found = findCategoryTrail(node.subcategories, name, next);
    if (found) return found;
  }
  return null;
};
