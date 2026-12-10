/* Тёмная тема без переписывания стилей вручную.
   Для каждого правила с цветами плагин добавляет рядом его тёмную копию
   под html[data-theme="dark"]: светлые фоны становятся тёмными, тёмный текст —
   светлым, оттенок сохраняется, фирменные цвета остаются узнаваемыми. */

const fs = require("fs");
const path = require("path");

const DARK = 'html[data-theme="dark"]';

const NAMED = {
  white: [255, 255, 255, 1],
  black: [0, 0, 0, 1],
};

const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));

const rgbToHsl = (r, g, b) => {
  r /= 255;
  g /= 255;
  b /= 255;
  const max = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (max + min) / 2;
  if (max === min) return [0, 0, l];
  const d = max - min;
  const s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
  let h;
  if (max === r) h = (g - b) / d + (g < b ? 6 : 0);
  else if (max === g) h = (b - r) / d + 2;
  else h = (r - g) / d + 4;
  return [h * 60, s, l];
};

const hslToRgb = (h, s, l) => {
  const k = (n) => (n + h / 30) % 12;
  const a = s * Math.min(l, 1 - l);
  const f = (n) => l - a * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0), f(8), f(4)].map((v) => Math.round(v * 255));
};

const parseColor = (str) => {
  const s = str.trim().toLowerCase();
  if (NAMED[s]) return NAMED[s];
  let m = s.match(/^#([0-9a-f]{3,8})$/);
  if (m) {
    let hex = m[1];
    if (hex.length === 3 || hex.length === 4)
      hex = hex
        .split("")
        .map((c) => c + c)
        .join("");
    if (hex.length !== 6 && hex.length !== 8) return null;
    const n = (i) => parseInt(hex.slice(i, i + 2), 16);
    return [n(0), n(2), n(4), hex.length === 8 ? n(6) / 255 : 1];
  }
  m = s.match(/^rgba?\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const ch = (p) => (p.endsWith("%") ? (parseFloat(p) * 255) / 100 : parseFloat(p));
    const alpha =
      parts[3] === undefined
        ? 1
        : parts[3].endsWith("%")
          ? parseFloat(parts[3]) / 100
          : parseFloat(parts[3]);
    const rgb = parts.slice(0, 3).map(ch);
    if (rgb.some(Number.isNaN)) return null;
    return [...rgb, alpha];
  }
  // Sass в сжатом виде пишет полупрозрачные цвета как hsla(0,0%,100%,.92)
  m = s.match(/^hsla?\(([^)]+)\)$/);
  if (m) {
    const parts = m[1].split(/[\s,/]+/).filter(Boolean);
    if (parts.length < 3) return null;
    const h = parseFloat(parts[0]);
    const sat = parseFloat(parts[1]) / 100;
    const light = parseFloat(parts[2]) / 100;
    const alpha =
      parts[3] === undefined
        ? 1
        : parts[3].endsWith("%")
          ? parseFloat(parts[3]) / 100
          : parseFloat(parts[3]);
    if ([h, sat, light, alpha].some(Number.isNaN)) return null;
    return [...hslToRgb(((h % 360) + 360) % 360, sat, light), alpha];
  }
  return null;
};

const format = ([r, g, b], a) =>
  a >= 1
    ? `#${[r, g, b].map((v) => v.toString(16).padStart(2, "0")).join("")}`
    : `rgba(${r}, ${g}, ${b}, ${+a.toFixed(3)})`;

// Фон: белое → тёмно-синеватая «карточка», светло-серое (фон страницы) → чуть темнее.
// Тёмные и насыщенные фоны (кнопки, баннеры) не трогаем.
// Почти бесцветный оттенок (#fbf9f9): насыщенность HSL у очень светлых цветов
// обманчиво высокая, поэтому смотрим на реальную «цветность»
const chroma = (s, l) => s * (1 - Math.abs(2 * l - 1));

const mapBackground = (h, s, l) => {
  if (l < 0.5) return null;
  if (s > 0.55 && l < 0.75) return null; // яркие фирменные плашки
  if (chroma(s, l) < 0.025) s = 0;
  // Тёплые оттенки на тёмном выглядят коричневыми — приглушаем их сильнее
  const warm = h < 70 || h > 330;
  const hue = s < 0.1 ? 218 : h;
  const sat = s < 0.1 ? 0.24 : Math.min(warm ? 0.14 : 0.4, s * 0.45);
  const light = l >= 0.8 ? 0.155 - (1 - l) * 0.3 : 0.2 + (0.8 - l) * 0.3;
  return [hue, sat, light];
};

// Текст: тёмное → светлое; насыщенные цвета (зелёный, синий, красный) — ярче
const mapText = (h, s, l) => {
  if (l >= 0.6) return null;
  if (s > 0.45 && l >= 0.25) return [h, s, Math.max(l, 0.64)];
  const sat = s < 0.1 ? 0.12 : Math.min(s, 0.5);
  const hue = s < 0.1 ? 215 : h;
  return [hue, sat, 0.93 - l * 0.55];
};

// Рамки и разделители: светлые → приглушённые тёмные
const mapBorder = (h, s, l) => {
  if (l < 0.6) return null;
  if (s > 0.55 && l < 0.75) return null;
  if (chroma(s, l) < 0.025) s = 0;
  const hue = s < 0.1 ? 218 : h;
  const sat = s < 0.1 ? 0.2 : Math.min(0.4, s * 0.5);
  return [hue, sat, 0.2 + (1 - l) * 0.45];
};

const COLOR_RE = /#[0-9a-fA-F]{3,8}\b|(?:rgb|hsl)a?\([^)]*\)|\b(?:white|black)\b/g;

const mapValue = (value, mapper) => {
  let changed = false;
  const out = value.replace(COLOR_RE, (match) => {
    const c = parseColor(match);
    if (!c) return match;
    const [r, g, b, a] = c;
    if (a === 0) return match;
    const mapped = mapper(...rgbToHsl(r, g, b));
    if (!mapped) return match;
    changed = true;
    return format(hslToRgb(mapped[0], clamp(mapped[1]), clamp(mapped[2])), a);
  });
  return changed ? out : null;
};

const BG_PROPS = new Set(["background", "background-color", "background-image"]);
const TEXT_PROPS = new Set([
  "color",
  "fill",
  "stroke",
  "caret-color",
  "-webkit-text-fill-color",
  "text-decoration-color",
  "column-rule-color",
]);
const BORDER_PROPS = /^(border(-(top|right|bottom|left|block|inline)(-(start|end))?)?(-color)?|outline(-color)?)$/;

const mapperForVar = (name) => {
  if (/(ink|text|muted|mute|title|heading|fg)/i.test(name) && !/bg|soft/.test(name))
    return mapText;
  if (/(line|border|divider|stroke)/i.test(name)) return mapBorder;
  if (/(bg|surface|card|soft|paper|panel|background|tint)/i.test(name))
    return mapBackground;
  return null;
};

// Переменные со всего проекта: стили часто объявляют их в одном файле, а используют в другом
let projectVars = null;
const loadProjectVars = () => {
  if (projectVars) return projectVars;
  projectVars = new Map();
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.(s?css)$/.test(entry.name)) {
        const text = fs.readFileSync(full, "utf8");
        for (const m of text.matchAll(/(--[\w-]+)\s*:\s*([^;{}]+);/g)) {
          const value = m[2].trim();
          if (value.includes("var(") || !parseColor(value)) continue;
          if (!projectVars.has(m[1])) projectVars.set(m[1], []);
          projectVars.get(m[1]).push({ head: "", value });
        }
      }
    }
  };
  try {
    walk(path.join(process.cwd(), "src"));
  } catch {}
  return projectVars;
};

// Подставляет значения переменных: сначала из этого файла, потом из проекта.
// Скобки считаются с вложенностью: var(--a, var(--b)) разбирается целиком.
const resolveVars = (value, vars, selector) => {
  let out = "";
  let i = 0;
  while (i < value.length) {
    const start = value.indexOf("var(", i);
    if (start === -1) {
      out += value.slice(i);
      break;
    }
    out += value.slice(i, start);
    let depth = 0;
    let end = start + 3;
    for (; end < value.length; end++) {
      if (value[end] === "(") depth++;
      else if (value[end] === ")" && --depth === 0) break;
    }
    if (end >= value.length) {
      out += value.slice(start);
      break;
    }
    const inner = value.slice(start + 4, end);
    const comma = inner.indexOf(",");
    const name = (comma === -1 ? inner : inner.slice(0, comma)).trim();
    const fallback = comma === -1 ? null : inner.slice(comma + 1).trim();
    const list = vars.get(name) || loadProjectVars().get(name);
    if (list) {
      const head = selector.trim().split(/[\s>+~,]/)[0];
      const own = list.find((v) => v.head === head) || list[0];
      out += own.value;
    } else if (fallback && !fallback.includes("var(")) {
      out += fallback;
    } else {
      out += value.slice(start, end + 1);
    }
    i = end + 1;
  }
  return out;
};

const mapperFor = (prop) => {
  if (prop.startsWith("--")) return mapperForVar(prop);
  if (BG_PROPS.has(prop)) return mapBackground;
  if (TEXT_PROPS.has(prop)) return mapText;
  if (BORDER_PROPS.test(prop)) return mapBorder;
  return null;
};

// rule.selectors делит по запятым с учётом скобок и экранирования (\, в классах Tailwind)
const darkSelector = (selectors) =>
  selectors
    .map((part) => {
      const s = part.trim();
      if (!s) return s;
      if (s.includes("data-theme")) return null;
      if (/^:root\b/.test(s)) return s.replace(/^:root/, DARK);
      if (/^html\b/.test(s)) return s.replace(/^html/, DARK);
      return `${DARK} ${s}`;
    })
    .filter(Boolean)
    .join(", ");

const insideKeyframes = (node) => {
  for (let p = node.parent; p; p = p.parent)
    if (p.type === "atrule" && /keyframes$/i.test(p.name)) return true;
  return false;
};

module.exports = () => ({
  postcssPlugin: "postcss-dark-theme",
  OnceExit(root) {
    // Файл со своей тёмной версией помечается комментарием /*! dark-theme: off */
    // Сторонние стили (node_modules) не трогаем
    const file = root.source?.input?.file || "";
    if (/[\\/]node_modules[\\/]/.test(file)) return;
    let off = false;
    root.walkComments((comment) => {
      if (comment.text.includes("dark-theme: off")) off = true;
    });
    if (off) return;
    // Переменные файла: имя → значения с «корнем» селектора, где объявлены
    const vars = new Map();
    root.walkDecls(/^--/, (decl) => {
      if (decl.parent?.type !== "rule" || insideKeyframes(decl.parent)) return;
      if (!COLOR_RE.test(decl.value) || decl.value.includes("var(")) {
        COLOR_RE.lastIndex = 0;
        return;
      }
      COLOR_RE.lastIndex = 0;
      const head = decl.parent.selector.trim().split(/[\s>+~,]/)[0];
      if (!vars.has(decl.prop)) vars.set(decl.prop, []);
      vars.get(decl.prop).push({ head, value: decl.value.trim() });
    });

    root.walkRules((rule) => {
      if (rule.__dark || insideKeyframes(rule)) return;
      if (!rule.selector || rule.selector.includes("data-theme")) return;
      const decls = [];
      rule.each((node) => {
        if (node.type !== "decl") return;
        const prop = node.prop.toLowerCase();
        const mapper = mapperFor(prop);
        if (!mapper) return;
        // Цвет через переменную: берём её значение и перекрашиваем по смыслу свойства
        const source =
          !prop.startsWith("--") && node.value.includes("var(")
            ? resolveVars(node.value, vars, rule.selector)
            : node.value;
        // Если цвет не меняется, но взят из переменной, фиксируем исходный цвет:
        // переменная в тёмной теме может стать другой (например, --ink как фон кнопки)
        const value =
          mapValue(source, mapper) ??
          (source !== node.value && !source.includes("var(") ? source : null);
        if (value) decls.push(node.clone({ value }));
      });
      if (!decls.length) return;
      // Сокращённое background сбрасывает clip/size/position — переносим их следом
      if (decls.some((d) => d.prop.toLowerCase() === "background")) {
        rule.each((node) => {
          if (
            node.type === "decl" &&
            /^(-webkit-)?background-(clip|size|position|repeat|origin|attachment)/i.test(
              node.prop,
            )
          )
            decls.push(node.clone());
        });
      }
      const selector = darkSelector(rule.selectors);
      if (!selector) return;
      const clone = rule.clone({ selector, nodes: [] });
      clone.__dark = true;
      decls.forEach((d) => clone.append(d));
      rule.after(clone);
    });
  },
});
module.exports.postcss = true;
