// Адреса товаров и категорий. Читаемая часть адреса (slug) приходит с бэкенда;
// пока её нет — старый адрес, страница сама переведёт с него на новый (308).

// Категории, ссылки на которые прописаны в коде страниц: название → slug.
// Slug на бэкенде не меняется, даже если категорию переименовали.
const KNOWN_SLUGS = {
  "DVR видеорегистраторы Hikvision": "dvr-videoregistratory-hikvision",
  "IP Hikvision": "ip-hikvision",
  "IP видеокамеры": "ip-videokamery",
  "TurboHD Hikvision": "turbohd-hikvision",
  "Wi-Fi камеры": "wi-fi-kamery",
  "Аксессуары": "aksessuary",
  "Акустические системы/колонки": "akusticheskie-sistemy-kolonki",
  "Аналоговые видеокамеры": "analogovye-videokamery",
  "Видеонаблюдение": "videonablyudenie",
  "Гаджеты для дома": "gadzhety-dlya-doma",
  "Домофоны Hikvision": "domofony-hikvision",
  "Звуковое оборудование для магазинов и помещений": "zvukovoe-oborudovanie-dlya-magazinov-i-pomescheniy",
  "Интерактивная панель": "interaktivnaya-panel",
  "Источники питания": "istochniki-pitaniya",
  "Кабели и шнуры": "kabeli-i-shnury",
  "Комплектующие ПК": "komplektuyuschie-pk",
  "Комплекты": "komplekty",
  "Компьютерная периферия": "kompyuternaya-periferiya",
  "Купольные IP - камеры": "kupolnye-ip-kamery",
  "Носители информации": "nositeli-informatsii",
  "Оргтехника": "orgtehnika",
  "Охранно-Пожарное Оборудование": "ohranno-pozharnoe-oborudovanie",
  "Поворотные IP - камеры": "povorotnye-ip-kamery",
  "Программное обеспечение": "programmnoe-obespechenie",
  "Проектное оборудование": "proektnoe-oborudovanie",
  "Сетевое оборудование": "setevoe-oborudovanie",
  "Сетевые видеорегистраторы Hikvision": "setevye-videoregistratory-hikvision",
  "Сетевые коммутаторы": "setevye-kommutatory",
  "Системы доступа СКУД Hikvision": "sistemy-dostupa-skud-hikvision",
  "Системы доступа СКУД и Домофоны": "sistemy-dostupa-skud-i-domofony",
  "Системы контроля доступа": "sistemy-kontrolya-dostupa",
  "Турникеты и шлагбаумы": "turnikety-i-shlagbaumy",
  "Цилиндрические IP - камеры": "tsilindricheskie-ip-kamery",
};

export const productHref = (product) =>
  `/productdetail/${encodeURIComponent(String(product.slug || product.id))}/`;

// category — объект с бэкенда ({ name, slug }) или просто название
export const categoryHref = (category) => {
  const name = typeof category === "string" ? category : category.name;
  const slug = category.slug || KNOWN_SLUGS[name];
  return slug
    ? `/catalog/${slug}/`
    : `/catalog/?category=${encodeURIComponent(name)}`;
};

export const findCategory = (tree, matches) => {
  for (const node of tree || []) {
    const found = matches(node)
      ? node
      : findCategory(node.subcategories, matches);
    if (found) return found;
  }
  return null;
};

// Адрес каталога из параметров: категория — в пути, фильтры — после «?»
export const catalogUrl = (params, tree) => {
  const rest = new URLSearchParams(params.toString());
  const name = rest.get("category");
  const slug =
    name &&
    (findCategory(tree, (c) => c.name === name)?.slug || KNOWN_SLUGS[name]);
  if (slug) rest.delete("category");
  const query = rest.toString();
  return `/catalog/${slug ? `${slug}/` : ""}${query ? `?${query}` : ""}`;
};
