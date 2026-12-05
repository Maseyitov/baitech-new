// ─────────────────────────────────────────────────────────────────────────────
// Иконки корневых категорий меню каталога.
// Ключ = id категории из базы (сверено с ответом /categories).
// Если бэк пересоздаст категории и id поменяются — иконки найдутся по названию
// (CATEGORY_ICONS_BY_NAME), поэтому квадратик по умолчанию появится реже.
// ─────────────────────────────────────────────────────────────────────────────

import {
  Battery,
  Tag,
  Speaker,
  Camera,
  Home,
  Zap,
  Cpu,
  Monitor,
  HardDrive,
  Printer,
  Wifi,
  LayoutGrid,
  Presentation,
  Volume2,
  Cable,
  Network,
  ShieldAlert,
  KeyRound,
  Briefcase,
  Code,
} from "lucide-react";

const SIZE = 18;

export const CATEGORY_ICONS = {
  60: <Battery size={SIZE} />, // Аккумуляторы
  156: <Tag size={SIZE} />, // Аксессуары
  61: <Speaker size={SIZE} />, // Акустические системы/колонки
  209: <Camera size={SIZE} />, // Видеонаблюдение
  58: <Home size={SIZE} />, // Гаджеты для дома
  155: <Volume2 size={SIZE} />, // Звуковое оборудование для магазинов и помещений
  67: <Presentation size={SIZE} />, // Интерактивная панель (доска на стойке)
  59: <Zap size={SIZE} />, // Источники питания
  153: <Cable size={SIZE} />, // Кабели и шнуры
  353: <Cpu size={SIZE} />, // Комплектующие ПК
  55: <Monitor size={SIZE} />, // Компьютерная периферия
  582: <Cpu size={SIZE} />, // Компьютерные комплектующие
  56: <HardDrive size={SIZE} />, // Носители информации
  57: <Printer size={SIZE} />, // Оргтехника
  75: <ShieldAlert size={SIZE} />, // Охранно-Пожарное Оборудование
  154: <Code size={SIZE} />, // Программное обеспечение
  151: <Briefcase size={SIZE} />, // Проектное оборудование
  327: <Wifi size={SIZE} />, // Сетевое оборудование
  152: <Network size={SIZE} />, // Сетевые коммутаторы
  259: <KeyRound size={SIZE} />, // Системы доступа СКУД и Домофоны

  // ── Новые категории — добавляй сюда: id: <Иконка size={SIZE} />, // Название
};

// Запасной вариант: если id не нашёлся — ищем по началу названия
const CATEGORY_ICONS_BY_NAME = [
  ["аккумулятор", <Battery size={SIZE} key="n1" />],
  ["аксессуар", <Tag size={SIZE} key="n2" />],
  ["акустическ", <Speaker size={SIZE} key="n3" />],
  ["видеонаблюд", <Camera size={SIZE} key="n4" />],
  ["гаджет", <Home size={SIZE} key="n5" />],
  ["звуков", <Volume2 size={SIZE} key="n6" />],
  ["интерактивн", <Presentation size={SIZE} key="n7" />],
  ["источник", <Zap size={SIZE} key="n8" />],
  ["кабел", <Cable size={SIZE} key="n9" />],
  ["комплектующ", <Cpu size={SIZE} key="n10" />],
  ["компьютерн", <Monitor size={SIZE} key="n11" />],
  ["носител", <HardDrive size={SIZE} key="n12" />],
  ["оргтехник", <Printer size={SIZE} key="n13" />],
  ["охранно", <ShieldAlert size={SIZE} key="n14" />],
  ["программн", <Code size={SIZE} key="n15" />],
  ["проектн", <Briefcase size={SIZE} key="n16" />],
  ["сетевое", <Wifi size={SIZE} key="n17" />],
  ["сетевые коммутатор", <Network size={SIZE} key="n18" />],
  ["систем", <KeyRound size={SIZE} key="n19" />],
];

// Иконка по умолчанию, если не нашлось ни по id, ни по названию
export const DEFAULT_CATEGORY_ICON = <LayoutGrid size={SIZE} />;

export const getCategoryIcon = (category) => {
  if (!category) return DEFAULT_CATEGORY_ICON;
  if (CATEGORY_ICONS[category.id]) return CATEGORY_ICONS[category.id];
  const name = String(category.displayName || category.name || "")
    .toLowerCase()
    .replace(/ё/g, "е");
  const found = CATEGORY_ICONS_BY_NAME.find(([start]) =>
    name.startsWith(start),
  );
  return found ? found[1] : DEFAULT_CATEGORY_ICON;
};
