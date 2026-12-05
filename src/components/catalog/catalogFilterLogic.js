// ─── Фильтры каталога по характеристикам (как на Дельте) ─────────────────────
//
// Откуда берутся характеристики товара:
//  1. С бэка — поле product.attributes: { resolution: "4mp", connection: ["wifi","poe"] }
//  2. Пока бэка нет — разбираем название товара («4MP 2.8mm IR 30m Mic Wi-Fi»)
//
// Какие фильтры показывать:
//  1. С бэка — GET /products/categories/{id}/filters/ (названия, порядок, значения)
//  2. Пока бэка нет — ATTRIBUTE_DEFS ниже. Показываются только те характеристики,
//     по которым товары категории реально отличаются (нет смысла в фильтре,
//     где у всех товаров одно и то же значение).
//
// Выбор хранится в адресе: ?brand=1,5&attr_resolution=2mp,4mp&attr_microphone=yes
// Внутри одной характеристики — ИЛИ (2 MP или 4 MP), между разными — И.

export const BRAND_SLUG = "brand";
export const ATTR_PARAM_PREFIX = "attr_";

const lower = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/ё/g, "е");
const num = (value) => Number(String(value).replace(",", "."));
const cleanNumber = (value) => String(num(value)); // «2,80» → «2.8»

// ─── Что за товар (чтобы не путать камеру с кронштейном или диском) ─────────

const ACCESSORY_RE =
  /кронштейн|креплени|монтажн\w* коробк|распределительн\w* коробк|\bбокс\b|адаптер|блок питания|кожух|bracket|mount|junction box/;
const isCamera = (name) =>
  !ACCESSORY_RE.test(name) &&
  /камер|camera|\bcam\b|видеокам|\bipc\b|\bhac\b|ds-2c|ptz/.test(name);
const isRecorder = (name) =>
  /регистратор|recorder|\bnvr|\bdvr|\bxvr/.test(name) && !isCamera(name);
const isSwitch = (name) => /коммутатор|\bswitch\b|свитч/.test(name);
const isStorage = (name) =>
  !isCamera(name) &&
  /\bhdd\b|\bssd\b|жестк\w* диск|накопител|флеш|flash|micro ?sd|карт\w* памяти/.test(
    name,
  );

// ─── Характеристики (запасной вариант, пока нет бэка) ───────────────────────
// extract(name) → массив значений (slug). Пустой массив — значения нет.

const t = (ru, ky, en) => ({ ru, ky, en });

const FORM_FACTORS = {
  ptz: t("Поворотная (PTZ)", "Айлануучу (PTZ)", "PTZ"),
  dome: t("Купольная", "Күмбөз сымал", "Dome"),
  turret: t("Турельная", "Турелдик", "Turret"),
  bullet: t("Цилиндрическая", "Цилиндр сымал", "Bullet"),
  cube: t("Кубическая", "Куб сымал", "Cube"),
  fisheye: t("Fisheye", "Fisheye", "Fisheye"),
};
const ILLUMINATION = {
  hybrid: t(
    "Смарт-гибрид (ИК + LED)",
    "Смарт-гибрид (ИК + LED)",
    "Smart hybrid (IR + LED)",
  ),
  color: t("Цветная ночью (LED)", "Түнкүсүн түстүү (LED)", "Full color (LED)"),
  ir: t("ИК-подсветка", "ИК-жарык", "Infrared"),
};
const IR_RANGES = {
  20: t("до 20 м", "20 мге чейин", "up to 20 m"),
  30: t("до 30 м", "30 мге чейин", "up to 30 m"),
  50: t("до 50 м", "50 мге чейин", "up to 50 m"),
  "50plus": t("более 50 м", "50 мден ашык", "over 50 m"),
};
const YES_NO = { yes: t("Да", "Ооба", "Yes"), no: t("Нет", "Жок", "No") };
const CONNECTION = {
  wifi: t("Wi-Fi", "Wi-Fi", "Wi-Fi"),
  "4g": t("4G", "4G", "4G"),
  poe: t("PoE", "PoE", "PoE"),
};
const PLACEMENT = {
  outdoor: t("Уличная", "Көчө үчүн", "Outdoor"),
  indoor: t("Для помещений", "Имарат ичи үчүн", "Indoor"),
};
const RECORDER_TYPES = {
  nvr: t("NVR (IP)", "NVR (IP)", "NVR (IP)"),
  xvr: t("XVR (гибридный)", "XVR (гибриддик)", "XVR (hybrid)"),
  dvr: t("DVR (аналоговый)", "DVR (аналогдук)", "DVR (analog)"),
};

const fromMap = (map) => ({
  label: (value, lang) => map[value]?.[lang] || map[value]?.ru || value,
  order: (value) => {
    const index = Object.keys(map).indexOf(value);
    return index === -1 ? 999 : index;
  },
});

export const ATTRIBUTE_DEFS = [
  {
    slug: "resolution",
    title: t("Разрешение", "Чечилиши", "Resolution"),
    extract: (name) => {
      if (!isCamera(name) && !isRecorder(name)) return [];
      const m = name.match(/(\d{1,2}(?:[.,]\d)?)\s?(?:mp|мп|mpx|мпикс)\b/);
      if (m) return [`${cleanNumber(m[1])}mp`];
      if (/3840\s?[×x]\s?2160|\b4k\b/.test(name)) return ["8mp"];
      if (/2560\s?[×x]\s?1440/.test(name)) return ["4mp"];
      if (/1920\s?[×x]\s?1080|1080p/.test(name)) return ["2mp"];
      return [];
    },
    label: (value) => `${value.replace("mp", "")} MP`,
    order: (value) => num(value.replace("mp", "")),
  },
  {
    slug: "form_factor",
    title: t("Форм-фактор", "Форм-фактор", "Form factor"),
    extract: (name) => {
      if (!isCamera(name)) return [];
      if (/поворот|\bptz\b|speed ?dome/.test(name)) return ["ptz"];
      if (/fish ?eye|рыбий глаз/.test(name)) return ["fisheye"];
      if (/турел|turret|eyeball/.test(name)) return ["turret"];
      if (/купол|\bdome\b/.test(name)) return ["dome"];
      if (/кубическ|\bcube\b/.test(name)) return ["cube"];
      if (/буллет|цилиндр|bullet/.test(name)) return ["bullet"];
      return [];
    },
    ...fromMap(FORM_FACTORS),
  },
  {
    slug: "lens",
    title: t("Объектив", "Объектив", "Lens"),
    extract: (name) => {
      if (!isCamera(name)) return [];
      if (
        /\d(?:[.,]\d+)?\s?(?:-|–|~)\s?\d+(?:[.,]\d+)?\s?mm|вариофокал|varifocal|motorized/.test(
          name,
        )
      )
        return ["vari"];
      const m = name.match(/(\d{1,2}(?:[.,]\d{1,2})?)\s?mm\b/);
      return m ? [cleanNumber(m[1])] : [];
    },
    label: (value, lang) =>
      value === "vari"
        ? t("Вариофокальный", "Варифокалдык", "Varifocal")[lang] ||
          "Вариофокальный"
        : `${value} ${lang === "en" ? "mm" : "мм"}`,
    order: (value) => (value === "vari" ? 999 : num(value)),
  },
  {
    slug: "illumination",
    title: t("Подсветка", "Жарык", "Illumination"),
    extract: (name) => {
      if (!isCamera(name)) return [];
      if (/smart ?(dual|hybrid) ?light|гибридн\w* подсвет/.test(name))
        return ["hybrid"];
      if (/colorvu|full[\s-]?colou?r|\bled\b|warm ?light|цветн/.test(name))
        return ["color"];
      if (
        /\be?xir\b|\bir\b|ик-?подсвет|smartir|\bir\s?\d|\br\s?\d{2}\s?m\b/.test(
          name,
        )
      )
        return ["ir"];
      return [];
    },
    ...fromMap(ILLUMINATION),
  },
  {
    slug: "ir_range",
    title: t("Дальность подсветки", "Жарыктын аралыгы", "Illumination range"),
    extract: (name) => {
      if (!isCamera(name)) return [];
      const m = name.match(
        /(?:e?xir|\bir|\bled|ик|\br)\s?(\d{1,3})\s?(?:m|м)\b/,
      );
      if (!m) return [];
      const meters = Number(m[1]);
      if (meters <= 20) return ["20"];
      if (meters <= 30) return ["30"];
      if (meters <= 50) return ["50"];
      return ["50plus"];
    },
    ...fromMap(IR_RANGES),
  },
  {
    slug: "microphone",
    title: t("Микрофон", "Микрофон", "Microphone"),
    extract: (name) => {
      if (!isCamera(name)) return [];
      return /\bmic\b|микрофон|two-way|аудио|\baudio\b|speaker|динамик/.test(
        name,
      )
        ? ["yes"]
        : ["no"];
    },
    ...fromMap(YES_NO),
  },
  {
    slug: "connection",
    title: t("Wi-Fi / 4G / PoE", "Wi-Fi / 4G / PoE", "Wi-Fi / 4G / PoE"),
    extract: (name) => {
      const out = [];
      if (/wi-?fi/.test(name)) out.push("wifi");
      if (/\b4g\b|\blte\b/.test(name)) out.push("4g");
      if (/\bpoe\b/.test(name)) out.push("poe");
      return out;
    },
    ...fromMap(CONNECTION),
  },
  {
    slug: "placement",
    title: t("Исполнение", "Аткарылышы", "Placement"),
    extract: (name) => {
      if (!isCamera(name)) return [];
      if (/уличн|outdoor|\bip6[5-8]\b/.test(name)) return ["outdoor"];
      if (/внутрен|для помещ|indoor/.test(name)) return ["indoor"];
      return [];
    },
    ...fromMap(PLACEMENT),
  },
  {
    slug: "recorder_type",
    title: t("Тип регистратора", "Регистратордун түрү", "Recorder type"),
    extract: (name) => {
      if (!isRecorder(name)) return [];
      if (/\bxvr|гибрид|hdcvi/.test(name)) return ["xvr"];
      if (
        /\bnvr|сетев\w* (ip )?видеорегистратор|ip[\s-]видеорегистратор/.test(
          name,
        )
      )
        return ["nvr"];
      if (/\bdvr/.test(name)) return ["dvr"];
      return [];
    },
    ...fromMap(RECORDER_TYPES),
  },
  {
    slug: "channels",
    title: t("Количество каналов", "Каналдардын саны", "Channels"),
    extract: (name) => {
      if (!isRecorder(name)) return [];
      const m = name.match(/(\d{1,3})\s?-?\s?(?:канал|кан\.|ch\b|channel)/);
      return m ? [String(Number(m[1]))] : [];
    },
    label: (value) => value,
    order: (value) => num(value),
  },
  {
    slug: "ports",
    title: t("Количество портов", "Порттордун саны", "Ports"),
    extract: (name) => {
      if (!isSwitch(name)) return [];
      const m = name.match(/(\d{1,2})\s?-?\s?(?:порт|port)/);
      return m ? [String(Number(m[1]))] : [];
    },
    label: (value) => value,
    order: (value) => num(value),
  },
  {
    slug: "capacity",
    title: t("Объём", "Көлөмү", "Capacity"),
    extract: (name) => {
      if (!isStorage(name)) return [];
      const m = name.match(/(\d+(?:[.,]\d+)?)\s?(tb|тб|gb|гб)\b/);
      if (!m) return [];
      const unit = /t|т/.test(m[2]) ? "tb" : "gb";
      return [`${cleanNumber(m[1])}${unit}`];
    },
    label: (value, lang) => {
      const isTb = value.endsWith("tb");
      const unit = isTb
        ? lang === "en"
          ? "TB"
          : "ТБ"
        : lang === "en"
          ? "GB"
          : "ГБ";
      return `${value.slice(0, -2)} ${unit}`;
    },
    order: (value) =>
      num(value.slice(0, -2)) * (value.endsWith("tb") ? 1024 : 1),
  },
];

// ─── Характеристики одного товара ───────────────────────────────────────────

const toList = (value) =>
  value === null || value === undefined || value === ""
    ? []
    : (Array.isArray(value) ? value : [value]).map((v) =>
        String(v && typeof v === "object" ? (v.slug ?? v.value ?? v.id) : v),
      );

// Характеристики, которые прислал бэк: { slug: ["значение", ...] }
const readBackendAttributes = (backend) => {
  const out = {};
  if (backend && typeof backend === "object" && !Array.isArray(backend)) {
    // вариант { resolution: "4mp", lens: ["2.8", "4"] }
    Object.entries(backend).forEach(([slug, value]) => {
      const list = toList(value);
      if (list.length) out[slug] = list;
    });
  } else if (Array.isArray(backend)) {
    // вариант [{ attribute: "resolution", value: "4mp" }, ...]
    // или [{ attribute: { slug }, value: { slug } }, ...]
    backend.forEach((item) => {
      const slug =
        item?.attribute?.slug ??
        item?.attribute_slug ??
        item?.attribute ??
        item?.slug;
      const value = item?.value?.slug ?? item?.value_slug ?? item?.value;
      if (
        slug &&
        typeof slug !== "object" &&
        value !== undefined &&
        value !== null &&
        value !== ""
      ) {
        (out[slug] ||= []).push(String(value));
      }
    });
  }
  return out;
};

// Характеристики из названия товара (запасной вариант)
const parseNameAttributes = (product) => {
  const out = {};
  const name = lower(
    [product?.name, product?.name_ru].filter(Boolean).join(" "),
  );
  ATTRIBUTE_DEFS.forEach((def) => {
    const values = def.extract(name);
    if (values.length) out[def.slug] = values;
  });
  return out;
};

// { slug: ["значение", ...] }. Берём то, что прислал бэк, а чего бэк
// не прислал (пустое поле или товар ещё не заполнен) — достаём из названия.
// Бренд кладём туда же (slug "brand"), чтобы фильтровать одинаково.
export const getProductAttributes = (product) => {
  const out = {
    ...parseNameAttributes(product),
    ...readBackendAttributes(product?.attributes),
  };
  const brand =
    product?.brand && typeof product.brand === "object"
      ? product.brand.id
      : product?.brand;
  if (brand !== null && brand !== undefined) out[BRAND_SLUG] = [String(brand)];
  return out;
};

// ─── Выбор из адреса страницы ───────────────────────────────────────────────

export const parseSelectedFilters = (searchParams) => {
  const selected = {};
  const brand = searchParams.get(BRAND_SLUG);
  if (brand) selected[BRAND_SLUG] = brand.split(",").filter(Boolean);
  searchParams.forEach((value, key) => {
    if (!key.startsWith(ATTR_PARAM_PREFIX) || !value) return;
    selected[key.slice(ATTR_PARAM_PREFIX.length)] = value
      .split(",")
      .filter(Boolean);
  });
  return selected;
};

export const paramNameFor = (slug) =>
  slug === BRAND_SLUG ? BRAND_SLUG : `${ATTR_PARAM_PREFIX}${slug}`;

export const countSelected = (selected) =>
  Object.values(selected).reduce((sum, list) => sum + list.length, 0);

// Подходит ли товар под выбранные фильтры (skipSlug — не учитывать эту группу,
// нужно для подсчёта количества внутри самой группы)
export const matchesFilters = (attrs, selected, skipSlug = null) => {
  for (const [slug, values] of Object.entries(selected)) {
    if (slug === skipSlug || !values.length) continue;
    const productValues = attrs[slug];
    if (!productValues || !productValues.some((v) => values.includes(v)))
      return false;
  }
  return true;
};

// ─── Группы фильтров для категории ──────────────────────────────────────────

const pickLang = (obj, field, lang) =>
  obj?.[`${field}_${lang}`] || obj?.[field] || "";

/**
 * Какие группы показать и с какими значениями.
 *  products     — товары категории (до выбора фильтров)
 *  attrsOf      — (product) => { slug: [values] }
 *  backendDefs  — ответ /filters/ (attributes) или null
 *  lang         — ru / ky / en
 */
export const buildAttributeGroups = (products, attrsOf, backendDefs, lang) => {
  // Какие значения реально встречаются и у скольких товаров
  const present = new Map(); // slug -> Map(value -> count)
  products.forEach((product) => {
    Object.entries(attrsOf(product)).forEach(([slug, values]) => {
      if (slug === BRAND_SLUG) return;
      if (!present.has(slug)) present.set(slug, new Map());
      const map = present.get(slug);
      values.forEach((v) => map.set(v, (map.get(v) || 0) + 1));
    });
  });

  // Нет смысла в фильтре, если у всех товаров одно и то же значение
  const isUseful = (slug) => {
    const map = present.get(slug);
    if (!map || map.size === 0) return false;
    if (map.size >= 2) return true;
    const [onlyCount] = map.values();
    return onlyCount < products.length;
  };

  // Свои описания (разбор названия) — по ним работают товары,
  // которые бэк ещё не заполнил
  const localGroups = ATTRIBUTE_DEFS.filter((def) => isUseful(def.slug)).map(
    (def) => ({
      slug: def.slug,
      title: def.title[lang] || def.title.ru,
      values: [...present.get(def.slug).keys()]
        .sort((a, b) => def.order(a) - def.order(b))
        .map((value) => ({ value, label: def.label(value, lang) })),
    }),
  );

  if (!Array.isArray(backendDefs) || !backendDefs.length) return localGroups;

  // Фильтры с бэка. Значение товара может прийти как slug, id или название —
  // сверяем по всем трём
  const backendGroups = backendDefs
    .map((def) => {
      const slug = def.slug ?? def.code ?? String(def.id);
      const map = present.get(slug);
      if (!map || !isUseful(slug)) return null;

      const seen = new Set();
      const values = [];
      (def.values || []).forEach((v) => {
        const keys = [v.slug, v.id, v.value, v.name, v.name_ru]
          .filter((k) => k !== undefined && k !== null && k !== "")
          .map(String);
        const hit = keys.find((k) => map.has(k));
        if (!hit || seen.has(hit)) return;
        seen.add(hit);
        values.push({
          value: hit,
          label: pickLang(v, "name", lang) || String(v.value ?? hit),
        });
      });

      // Бэк не прислал список значений — показываем то, что есть у товаров
      if (!values.length && !(def.values || []).length) {
        [...map.keys()].forEach((value) =>
          values.push({ value, label: value }),
        );
      }

      return values.length
        ? { slug, title: pickLang(def, "name", lang) || slug, values }
        : null;
    })
    .filter(Boolean);

  // Сначала фильтры бэка, потом свои — для характеристик, которых у бэка нет
  const backendSlugs = new Set(backendGroups.map((g) => g.slug));
  return [
    ...backendGroups,
    ...localGroups.filter((g) => !backendSlugs.has(g.slug)),
  ];
};

// Сколько товаров будет, если отметить значение (с учётом остальных фильтров)
export const countValues = (products, attrsOf, selected, slug) => {
  const counts = new Map();
  products.forEach((product) => {
    const attrs = attrsOf(product);
    if (!matchesFilters(attrs, selected, slug)) return;
    (attrs[slug] || []).forEach((v) => counts.set(v, (counts.get(v) || 0) + 1));
  });
  return counts;
};
