// Проверка состава категорий на фронте.
// Бэк иногда кладёт товар не туда: NVR — в «DVR видеорегистраторы», купольную
// камеру — в «Поворотные», камеру серии ECO — в «Купольные Dahua» вместо «ECO series».
// Здесь по названиям категорий и товаров определяем тип, бренд и форму,
// переносим товар туда, где ему место, и добираем товары серий.

const BRANDS = [
  ["hilook", /hilook/],
  ["hiwatch", /hiwatch/],
  ["ezviz", /ezviz/],
  ["hikvision", /hikvision/],
  ["imou", /imou/],
  ["dahua", /dahua/],
  ["tp-link", /tp-?link|tapo|vigi/],
  ["ajax", /ajax/],
];

// Суббренд может лежать в категории основного бренда
const FAMILY = { hilook: "hikvision", hiwatch: "hikvision", ezviz: "hikvision", imou: "dahua" };

const SHAPES = [
  ["dome", /купол|dome|турел|turret|eyeball/],
  ["bullet", /буллет|цилиндр|bullet/],
  ["ptz", /поворот|ptz|скоростн/],
  ["cube", /кубическ|cube/],
];

const ACCESSORY_RE =
  /^(кронштейн|крепление|монтажн|адаптер|коробка|распред|блок питания|кабель|разъ[её]м)/;

const brandOfText = (text) => {
  const t = String(text || "").toLowerCase();
  for (const [brand, re] of BRANDS) if (re.test(t)) return brand;
  return null;
};

const shapesOf = (text) => {
  const t = String(text || "").toLowerCase();
  return SHAPES.filter(([, re]) => re.test(t)).map(([shape]) => shape);
};

const productName = (p) => String(p?.name_ru || p?.name || "");

// Тип товара по названию: сетевой/гибридный регистратор, IP/аналоговая камера, крепёж
export const productKind = (product) => {
  const name = productName(product).toLowerCase();
  if (ACCESSORY_RE.test(name)) return "acc";
  if (/\bnvr|сетев\S* (ip )?видеорегистр|\bhwn-|ds-[79]\d{3}ni/.test(name)) return "nvr";
  if (
    /\bdvr|\bxvr|hd-?cvi видеорегистр|гибридн\S* видеорегистр|аналогов\S* видеорегистр|turbo ?hd видеорегистр|\bhwd-/.test(
      name,
    )
  )
    return "dvr";
  const ip = /ip[ -]?(видео)?камер|\bipc-|ds-2cd|ds-2de|\bhwi-|wi-?fi[ -]?камер|камера .*wi-?fi/.test(
    name,
  );
  if (!ip && /hd-?cvi|turbo ?hd|\bhac-|ds-2ce|\bhwt-|аналогов\S* (видео)?камер|hdtvi/.test(name))
    return "analog";
  return ip ? "ipcam" : null;
};

// Камера серии ECO от Dahua: «ECO» в названии или модель с «1E» (IPC-B1E40, T1E20…)
const isDahuaEco = (product, brand) =>
  (brand === "dahua" || /dahua/i.test(productName(product))) &&
  productKind(product) === "ipcam" &&
  (/\beco\b/i.test(productName(product)) || /(ipc|^|\s)-?[a-z]*1e\d/i.test(productName(product)));

export const buildCategoryFix = (categories, brandsById = {}) => {
  const byId = new Map();
  const pathOf = new Map();
  const walk = (node, trail) => {
    const id = String(node.id);
    const path = [...trail, node];
    byId.set(id, node);
    pathOf.set(id, path);
    (node.subcategories || []).forEach((child) => walk(child, path));
  };
  (categories || []).forEach((node) => walk(node, []));

  const memo = (fn) => {
    const cache = new Map();
    return (id) => {
      const key = String(id);
      if (!cache.has(key)) cache.set(key, fn(key));
      return cache.get(key);
    };
  };

  // Что должно лежать в категории — по её названию и названиям родителей
  const kindOfCat = memo((id) => {
    const path = pathOf.get(id) || [];
    for (let i = path.length - 1; i >= 0; i--) {
      const name = String(path[i].name || "").toLowerCase();
      if (name.includes("декодер")) return null;
      if (name.includes("dvr") && name.includes("nvr")) return "rec";
      if (/dvr|аналоговые и гибридные видеорегистр/.test(name)) return "dvr";
      if (/сетевые (ip )?видеорегистр|nvr/.test(name)) return "nvr";
      if (/ip видеокамер|wi-fi камер|^ip /.test(name)) return "ipcam";
      if (/аналоговые видеокамер|hdcvi|turbohd/.test(name)) return "analog";
      if (/крепления/.test(name)) return "acc";
    }
    return null;
  });
  const brandOfCat = memo((id) => {
    const path = pathOf.get(id) || [];
    for (let i = path.length - 1; i >= 0; i--) {
      const brand = brandOfText(path[i].name);
      if (brand) return brand;
    }
    return null;
  });
  const shapeOfCat = memo((id) => {
    const shapes = shapesOf(byId.get(id)?.name);
    return shapes.length === 1 ? shapes[0] : null;
  });
  const isEcoCat = memo(
    (id) => /eco/i.test(byId.get(id)?.name || "") && brandOfCat(id) === "dahua",
  );

  const brandOf = (product) => {
    const raw = product?.brand;
    const name =
      raw && typeof raw === "object" ? raw.name : brandsById[raw] || "";
    return brandOfText(name) || brandOfText(productName(product));
  };

  const brandFits = (catBrand, brand, product) =>
    !catBrand ||
    !brand ||
    catBrand === brand ||
    FAMILY[brand] === catBrand ||
    productName(product).toLowerCase().includes(catBrand);

  // Почему товар не подходит категории (пустой список — подходит)
  const conflicts = (product, catId) => {
    const id = String(catId);
    const why = [];
    const kind = productKind(product);
    const catKind = kindOfCat(id);
    if (
      kind &&
      catKind &&
      kind !== catKind &&
      !(catKind === "rec" && (kind === "nvr" || kind === "dvr"))
    )
      why.push("kind");
    const catShape = shapeOfCat(id);
    const shapes = shapesOf(productName(product));
    if (catShape && shapes.length === 1 && shapes[0] !== catShape) why.push("shape");
    if (!brandFits(brandOfCat(id), brandOf(product), product)) why.push("brand");
    if (isEcoCat(id) && !isDahuaEco(product, brandOf(product))) why.push("series");
    return why;
  };

  // Насколько категория подходит: совпали тип, бренд, форма
  const score = (product, id) => {
    let s = 0;
    const kind = productKind(product);
    if (kind && kindOfCat(id) === kind) s += 4;
    const catBrand = brandOfCat(id);
    const brand = brandOf(product);
    if (catBrand && brand && catBrand === brand) s += 3;
    else if (catBrand && FAMILY[brand] === catBrand) s += 1;
    const catShape = shapeOfCat(id);
    if (catShape && shapesOf(productName(product)).includes(catShape)) s += 2;
    if (isEcoCat(id)) s -= 1; // серия — дополнительное место, не основное
    return s + (pathOf.get(id)?.length || 0) * 0.1;
  };

  // Куда перенести товар: лучшая подходящая категория того же раздела,
  // иначе ближайший родитель без противоречий
  const relocate = (product, catId) => {
    const path = pathOf.get(catId);
    const rootId = String(path[0].id);
    let best = null;
    for (const [id, node] of byId) {
      if (id === catId || String(pathOf.get(id)[0].id) !== rootId) continue;
      if (node.product_count === 0) continue;
      if (conflicts(product, id).length) continue;
      const s = score(product, id);
      if (!best || s > best.s) best = { s, id };
    }
    if (best && best.s >= 4) return best.id;
    for (let i = path.length - 2; i >= 0; i--) {
      const id = String(path[i].id);
      if (!conflicts(product, id).length) return id;
    }
    return rootId;
  };

  // Настоящая категория товара (с учётом переноса)
  const effective = new Map();
  const categoryOf = (product) => {
    const raw = product?.category;
    const catId = String(raw && typeof raw === "object" ? raw.id : raw);
    if (!byId.has(catId)) return catId;
    const key = `${product.id}:${catId}`;
    if (!effective.has(key)) {
      // «Серия» — не повод уносить товар из его основной категории
      const why = conflicts(product, catId).filter((w) => w !== "series");
      effective.set(key, why.length ? relocate(product, catId) : catId);
    }
    return effective.get(key);
  };

  // Дополнительное членство: товары серии ECO Dahua лежат и в «ECO series DAHUA»
  const ecoIds = [...byId.keys()].filter((id) => isEcoCat(id));
  const extraCategories = (product) =>
    ecoIds.filter((id) => isDahuaEco(product, brandOf(product)));

  // Общая категория по форме («Купольные IP - камеры») без бренда:
  // в неё входят товары соседних брендовых категорий той же формы
  const shapeGroup = (catId) => {
    const id = String(catId);
    const shape = shapeOfCat(id);
    const path = pathOf.get(id);
    if (!shape || brandOfCat(id) || !path || path.length < 2) return null;
    return { parentId: String(path[path.length - 2].id), shape };
  };
  const inShapeGroup = (product, group, effId) => {
    const path = pathOf.get(effId);
    if (!path || !path.some((n) => String(n.id) === group.parentId)) return false;
    if (shapeOfCat(effId) === group.shape) return true;
    return false;
  };

  return { conflicts, categoryOf, extraCategories, shapeGroup, inShapeGroup };
};
