// ─────────────────────────────────────────────────────────────────────────────
// Порядок категорий на сайте — под работу БайТех, а не как прислал бэк.
// Действует везде: меню «Каталог», плитки в каталоге, фильтр «Категория».
//
// Как менять: просто переставь строки. Писать можно начало названия
// (регистр, «ё», скобки и лишние пробелы не важны).
// Категории, которых нет в списке, идут после перечисленных — в порядке бэка.
// ─────────────────────────────────────────────────────────────────────────────

// Главные разделы (1-й уровень)
export const ROOT_ORDER = [
  "Видеонаблюдение",
  "Системы доступа СКУД и Домофоны",
  "Охранно-Пожарное Оборудование",
  "Сетевое оборудование",
  "Сетевые коммутаторы",
  "Кабели и шнуры",
  "Интерактивная панель",
  "Проектное оборудование",
  "Звуковое оборудование",
  "Комплектующие ПК",
  "Компьютерная периферия",
  "Носители информации",
  "Оргтехника",
  "Источники питания",
  "Программное обеспечение",
  "Акустические системы",
  "Гаджеты для дома",
  "Аксессуары",
];

// Подкатегории: «название родителя»: [порядок детей]
export const CHILD_ORDER = {
  Видеонаблюдение: [
    "IP видеокамеры",
    "Аналоговые видеокамеры",
    "Сетевые коммутаторы",
    "Сетевые видеорегистраторы",
    "DVR видеорегистраторы",
    "Внутренние HDD",
    "Крепления и кронштейны",
    "Кабели и шнуры",
    "Пульты управления",
  ],

  "Сетевое оборудование": [
    "Коммутаторы сетевые",
    "Маршрутизаторы",
    "Wi-Fi роутеры",
    "Mesh Wi-Fi системы",
    "Wi-Fi точки доступа",
    "Wi-Fi адаптеры",
    "Медиаконвертеры и SFP модули",
    "Сетевые платы",
    "Умные розетки",
    // группы по брендам — в конце
    "Сетевое оборудование HUAWEI",
    "Сетевое оборудование MikroTik",
  ],
};

// ─── Ниже ничего менять не нужно ─────────────────────────────────────────────

// «Сетевое оборудование (delta) 2» → «сетевое оборудование»
export const normalizeCategoryName = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/ё/g, "е")
    .replace(/\([^)]*\)/g, " ")
    .replace(/[^a-zа-я0-9]+/g, " ")
    .replace(/\s+\d+\s*$/, "")
    .trim();

const prepare = (list) => list.map(normalizeCategoryName);

const ROOT_KEYS = prepare(ROOT_ORDER);
const CHILD_KEYS = Object.fromEntries(
  Object.entries(CHILD_ORDER).map(([parent, list]) => [
    normalizeCategoryName(parent),
    prepare(list),
  ]),
);

// Место в списке: точное совпадение важнее совпадения по началу
const rankIn = (keys, name) => {
  const n = normalizeCategoryName(name);
  const exact = keys.indexOf(n);
  if (exact !== -1) return exact;
  const prefix = keys.findIndex((key) => n.startsWith(key));
  return prefix === -1 ? keys.length : prefix;
};

/**
 * Сортирует дерево категорий по ROOT_ORDER / CHILD_ORDER.
 * То, чего нет в списках, — после, по id (старые сверху).
 */
export const sortCategoriesByCompanyOrder = (items, parent = null) => {
  if (!Array.isArray(items)) return items;
  const keys = parent
    ? CHILD_KEYS[normalizeCategoryName(parent.name)] || []
    : ROOT_KEYS;

  return [...items]
    .sort(
      (a, b) =>
        rankIn(keys, a?.name) - rankIn(keys, b?.name) ||
        (a?.id ?? 0) - (b?.id ?? 0),
    )
    .map((category) =>
      Array.isArray(category?.subcategories) && category.subcategories.length
        ? {
            ...category,
            subcategories: sortCategoriesByCompanyOrder(
              category.subcategories,
              category,
            ),
          }
        : category,
    );
};
