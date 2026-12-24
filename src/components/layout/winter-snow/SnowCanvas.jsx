"use client";
import { useEffect, useRef } from "react";

/* Снег на всём сайте.
   Снежинки падают, налипают на верхние кромки карточек, кнопок и картинок
   (с учётом скруглённых углов), осыпаются со склонов и краёв, тают.
   Мышкой (или пальцем) снег можно смахнуть — комочки разлетаются и падают дальше.

   Падающие снежинки рисуются на слое поверх окна, а сугробы — на отдельном слое,
   который прокручивается вместе со страницей: при прокрутке сугробы не дёргаются. */

// Кандидаты в поверхности: карточки, кнопки, картинки. Текст снегом не засыпаем.
const CANDIDATES =
  "body div, body section, body article, body aside, body a, body li, body form, body button, body img, body footer, body span";
// Шапка, модалки, плавающие кнопки и декорации
const SKIP =
  "header, [role='dialog'], [aria-modal='true'], [aria-hidden='true'], .bt-wm-logo, [data-snow-skip], canvas";

const CELL = 3; // ширина ячейки сугроба, px
const MAX_SURFACES = 140;
const CLASS_TTL = 4000; // как долго помним, подходит ли элемент под сугроб, мс
const REPOSE = 1.15; // максимальный перепад между соседними ячейками (угол осыпания)
const EDGE_HOLD = 1.6; // сколько снега удерживает край, прежде чем он сорвётся вниз
const MELT = 0.012; // px в секунду
const SLIDE = 0.12; // доля перепада, которая сползает за кадр
const EDGE_RATE = 0.07; // сколько снега за кадр может сорваться с края, px
const FADE = 0.86; // спрятанный блок: доля снега, остающаяся после кадра
const PILE_MARGIN = 420; // запас слоя сугробов выше и ниже окна, px

// Сила снегопада
const LEVELS = {
  light: {
    count: 0.55,
    speed: 0.9,
    settle: 0.6,
    cap: 0.75,
    wind: 0.7,
    melt: 1.4,
  },
  normal: { count: 1, speed: 1, settle: 1, cap: 1, wind: 1, melt: 1 },
  blizzard: {
    count: 2.6,
    speed: 1.45,
    settle: 2.3,
    cap: 1.9,
    wind: 3.2,
    melt: 0.45,
  },
};

const rand = (min, max) => min + Math.random() * (max - min);

const hasAlpha = (color) => {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) return false;
  const parts = match[1].split(/[ ,/]+/).filter(Boolean);
  return parts.length < 4 || Number(parts[3]) > 0.05;
};

const isSolid = (el, style) =>
  el.tagName === "IMG" ||
  hasAlpha(style.backgroundColor) ||
  style.backgroundImage !== "none" ||
  style.boxShadow !== "none" ||
  (parseFloat(style.borderTopWidth) > 0 && hasAlpha(style.borderTopColor));

// Верхний край картинки непрозрачен? (PNG с прозрачным фоном, фото товара
// на пустом поле) — смотрим реальные пиксели верхней полоски, результат помним
const opaqueTop = new Map();
const probe = document.createElement("canvas");
probe.width = 24;
probe.height = 2;
const topIsOpaque = (img) => {
  const src = img.currentSrc || img.src;
  if (opaqueTop.has(src)) return opaqueTop.get(src);
  let result = true;
  try {
    const ctx = probe.getContext("2d", { willReadFrequently: true });
    ctx.clearRect(0, 0, 24, 2);
    const h = Math.max(1, img.naturalHeight * 0.03);
    ctx.drawImage(img, 0, 0, img.naturalWidth, h, 0, 0, 24, 2);
    const data = ctx.getImageData(0, 0, 24, 2).data;
    let solid = 0;
    for (let i = 0; i < 24; i++) {
      const a = data[(24 + i) * 4 + 3];
      const [r, g, b] = [data[(24 + i) * 4], data[(24 + i) * 4 + 1], data[(24 + i) * 4 + 2]];
      // Прозрачное или почти белое поле (фото товара на белом) — не кромка
      if (a > 230 && !(r > 245 && g > 245 && b > 245)) solid++;
    }
    result = solid >= 18;
  } catch {
    // Картинка с другого сайта — пиксели не прочитать, считаем непрозрачной
  }
  if (opaqueTop.size > 400) opaqueTop.clear();
  opaqueTop.set(src, result);
  return result;
};

const looksOpaque = (img, style) => {
  if (!img.complete || !img.naturalWidth) return false;
  // Вписанная картинка с полями: верх рамки — пустота
  if (style.objectFit !== "cover" && style.objectFit !== "fill") {
    const box = img.clientWidth / Math.max(1, img.clientHeight);
    const own = img.naturalWidth / img.naturalHeight;
    if (Math.abs(own - box) / box > 0.02) return false;
  }
  return topIsOpaque(img);
};

const isDarkTheme = () =>
  document.documentElement.getAttribute("data-theme") === "dark";

// ---------- снежинки ----------

const makeCanvas = (size, dpr) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = Math.ceil(size * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { canvas, ctx };
};

// Дальний снег: мягкие размытые кружочки
const makeDot = (radius, dpr, dark) => {
  const full = radius * 2 + 6;
  const { canvas, ctx } = makeCanvas(full, dpr);
  const c = full / 2;
  const g = ctx.createRadialGradient(c, c, 0, c, c, radius + 1);
  if (dark) {
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.55, "rgba(240,246,255,0.9)");
    g.addColorStop(1, "rgba(200,220,245,0)");
  } else {
    // На светлом фоне — с голубой каймой, как в мультфильмах
    g.addColorStop(0, "rgba(255,255,255,1)");
    g.addColorStop(0.35, "rgba(236,245,255,1)");
    g.addColorStop(0.7, "rgba(160,200,243,1)");
    g.addColorStop(0.88, "rgba(92,150,222,0.9)");
    g.addColorStop(1, "rgba(92,150,222,0)");
  }
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(c, c, radius + 1, 0, Math.PI * 2);
  ctx.fill();
  return { canvas, full };
};

// Одна ветка снежинки: основной луч + симметричные веточки
const randomArm = (radius) => {
  const type = Math.random();
  const branches = [];
  if (type < 0.45) {
    // Звёздчатый дендрит: много веточек, к концу короче
    const n = 3 + Math.floor(Math.random() * 2);
    for (let k = 0; k < n; k++) {
      const at = 0.3 + (k / n) * 0.6;
      branches.push({ at, len: radius * (0.42 - k * 0.07) * rand(0.85, 1.1) });
    }
  } else if (type < 0.75) {
    // Две крупные веточки
    branches.push({ at: 0.42, len: radius * rand(0.36, 0.46) });
    branches.push({ at: 0.7, len: radius * rand(0.24, 0.32) });
  } else {
    // Пластинка с короткими шипами
    branches.push({ at: 0.62, len: radius * rand(0.18, 0.26) });
  }
  return {
    branches,
    plate: type >= 0.75 ? rand(0.3, 0.42) : type < 0.45 ? 0 : rand(0, 0.18),
    tip: Math.random() < 0.5,
  };
};

const traceCrystal = (ctx, radius, arm) => {
  ctx.beginPath();
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k;
    const cos = Math.cos(a);
    const sin = Math.sin(a);
    const p = (x, y) => [x * cos - y * sin, x * sin + y * cos];
    const line = (x1, y1, x2, y2) => {
      const [ax, ay] = p(x1, y1);
      const [bx, by] = p(x2, y2);
      ctx.moveTo(ax, ay);
      ctx.lineTo(bx, by);
    };
    line(0, 0, 0, -radius);
    for (const b of arm.branches) {
      const y = -radius * b.at;
      line(0, y, -b.len * 0.78, y - b.len * 0.72);
      line(0, y, b.len * 0.78, y - b.len * 0.72);
    }
    if (arm.tip) {
      line(-radius * 0.08, -radius * 0.9, 0, -radius);
      line(radius * 0.08, -radius * 0.9, 0, -radius);
    }
  }
};

const traceHex = (ctx, r) => {
  ctx.beginPath();
  for (let k = 0; k < 6; k++) {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (k === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
};

// Шестилучевая снежинка: у каждой свой рисунок веточек
const makeCrystal = (radius, dpr, dark, blur = 0) => {
  const full = radius * 2 + 8;
  const { canvas, ctx } = makeCanvas(full, dpr);
  const arm = randomArm(radius);
  const width = Math.max(1, radius / 5.5);
  ctx.translate(full / 2, full / 2);
  ctx.lineCap = "round";
  ctx.lineJoin = "round";
  if (blur) ctx.filter = `blur(${blur}px)`;

  if (dark) {
    ctx.shadowColor = "rgba(160,200,255,0.55)";
    ctx.shadowBlur = 3;
  } else {
    // Голубой контур под белым рисунком
    ctx.strokeStyle = "rgba(78,140,215,0.95)";
    ctx.lineWidth = width + 1.7;
    traceCrystal(ctx, radius, arm);
    ctx.stroke();
    if (arm.plate) {
      ctx.fillStyle = "rgba(78,140,215,0.95)";
      traceHex(ctx, radius * arm.plate + 0.9);
      ctx.fill();
    }
  }
  ctx.strokeStyle = "#ffffff";
  ctx.lineWidth = width;
  traceCrystal(ctx, radius, arm);
  ctx.stroke();
  ctx.shadowColor = "transparent";
  if (arm.plate) {
    ctx.fillStyle = dark ? "rgba(235,243,255,0.95)" : "#f4f9ff";
    traceHex(ctx, radius * arm.plate);
    ctx.fill();
    ctx.strokeStyle = dark ? "rgba(190,215,250,0.7)" : "rgba(120,170,230,0.8)";
    ctx.lineWidth = 0.7;
    traceHex(ctx, radius * arm.plate * 0.55);
    ctx.stroke();
  } else {
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(0, 0, Math.max(0.9, radius / 6), 0, Math.PI * 2);
    ctx.fill();
  }
  return { canvas, full };
};

const makeSprites = (dpr) => {
  const dark = isDarkTheme();
  return {
    dark,
    dots: [1.2, 1.6, 2.1].map((r) => makeDot(r, dpr, dark)),
    mid: [2.6, 3, 3.4, 3.8].map((r) => makeCrystal(r, dpr, dark, 0.35)),
    near: [4.6, 5.2, 5.8, 6.4, 7, 7.8].map((r) => makeCrystal(r, dpr, dark)),
  };
};

// ---------- поверхности ----------

// Радиус угла из CSS: «12px», «50%», «20px 10px» (эллипс) → { x, y } в px
const cornerOf = (value, width, height) => {
  const parts = String(value || "0").trim().split(/\s+/);
  const read = (part, size) =>
    part && part.endsWith("%")
      ? (parseFloat(part) / 100) * size
      : parseFloat(part) || 0;
  return { x: read(parts[0], width), y: read(parts[1] ?? parts[0], height) };
};

// Как браузер: если углы не помещаются в блок, все радиусы уменьшаются
const fitCorners = (left, right, width, height) => {
  const k = Math.min(
    1,
    left.x + right.x > 0 ? width / (left.x + right.x) : 1,
    left.y > 0 ? height / (2 * left.y) : 1,
    right.y > 0 ? height / (2 * right.y) : 1,
  );
  return [
    { x: left.x * k, y: left.y * k },
    { x: right.x * k, y: right.y * k },
  ];
};

// Профиль верхней кромки с учётом скругления углов (в т.ч. эллиптического):
// на сколько px кромка ниже top
const makeBase = (cells, width, left, right) => {
  const base = new Float32Array(cells);
  const drop = (corner, d) =>
    corner.y - corner.y * Math.sqrt(Math.max(0, 1 - (d / corner.x) ** 2));
  for (let i = 0; i < cells; i++) {
    const x = Math.min(width, i * CELL + CELL / 2);
    let dy = 0;
    if (left.x > 0 && x < left.x) dy = drop(left, left.x - x);
    else if (right.x > 0 && x > width - right.x)
      dy = drop(right, x - (width - right.x));
    base[i] = dy;
  }
  return base;
};

const cornerKey = ({ left, right }) =>
  `${left.x.toFixed(1)},${left.y.toFixed(1)},${right.x.toFixed(1)},${right.y.toFixed(1)}`;

// Крутые участки скруглённых углов: там снег не держится и соскальзывает вниз
const makeSteep = (base) => {
  const cells = base.length;
  const steep = new Uint8Array(cells);
  for (let i = 0; i < cells; i++) {
    const a = base[Math.max(0, i - 1)];
    const b = base[Math.min(cells - 1, i + 1)];
    const span = (Math.min(cells - 1, i + 1) - Math.max(0, i - 1)) * CELL;
    if (Math.abs(b - a) / span > 0.9) steep[i] = 1;
  }
  return steep;
};

// Плавная «случайная» волна: сугроб нигде не бывает идеально ровным
const makeCap = (cells, maxHeight) => {
  const cap = new Float32Array(cells);
  const waves = [0, 1, 2].map(() => ({
    f: rand(0.04, 0.16),
    p: rand(0, Math.PI * 2),
    a: rand(0.12, 0.22),
  }));
  for (let i = 0; i < cells; i++) {
    let v = 0.62;
    for (const w of waves) v += Math.sin(i * w.f + w.p) * w.a;
    cap[i] = Math.max(0.3, Math.min(1, v)) * maxHeight;
  }
  return cap;
};

export default function SnowCanvas({ level = "normal" }) {
  const canvasRef = useRef(null);
  const levelRef = useRef(LEVELS[level] || LEVELS.normal);
  const applyLevelRef = useRef(null);

  useEffect(() => {
    levelRef.current = LEVELS[level] || LEVELS.normal;
    applyLevelRef.current?.();
  }, [level]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    // Слой сугробов внутри документа: прокручивается вместе со страницей
    const pileCanvas = document.createElement("canvas");
    pileCanvas.setAttribute("aria-hidden", "true");
    Object.assign(pileCanvas.style, {
      position: "absolute",
      left: "0px",
      top: "0px",
      pointerEvents: "none",
      zIndex: "900",
      contain: "strict",
    });
    document.body.appendChild(pileCanvas);
    const pctx = pileCanvas.getContext("2d");
    const pdpr = Math.min(dpr, 1.5);
    let pileTop = 0;
    let pileHeight = 0;
    let pileWidth = 0;
    let pileDirty = true; // перерисовать сразу (сдвиг, смахивание)
    let pileSoft = false; // снег подсыпал/подтаял — можно перерисовать чуть позже
    let lastPileDraw = 0;
    let lastScrollY = -1;

    let width = 0;
    let height = 0;
    let flakes = [];
    let surfaces = [];
    let raf = 0;
    let lastScan = 0;
    let lastMelt = 0;
    let lastTime = performance.now();
    let headerBottom = 0;
    let wind = 0;
    let sprites = makeSprites(dpr);
    const states = new WeakMap(); // элемент → состояние сугроба
    const classes = new WeakMap(); // элемент → подходит ли под сугроб (кэш стилей)
    const piled = new Set(); // элементы, на которых уже лежит снег
    let scanScrollY = 0;
    let lastVisCheck = 0;
    const clumps = []; // комочки: сорвавшиеся с края и сметённые мышкой
    const pointer = { x: -999, y: -999, vx: 0, vy: 0, active: false, t: 0 };

    // Три слоя глубины: дальние — размытые точки, средние — маленькие снежинки,
    // ближние — крупные снежинки с узором
    const resetFlake = (flake, anywhere) => {
      const lv = levelRef.current;
      const layer = Math.random();
      flake.depth = layer < 0.5 ? 0 : layer < 0.83 ? 1 : 2;
      const pool = [sprites.dots, sprites.mid, sprites.near][flake.depth];
      flake.index = Math.floor(Math.random() * pool.length);
      flake.size = pool[flake.index].full * 0.4;
      flake.alpha = [0.75, 0.92, 1][flake.depth] * rand(0.85, 1);
      flake.speed = [24, 38, 54][flake.depth] * rand(0.8, 1.2) * lv.speed;
      flake.x = rand(-40, width + 40);
      flake.y = anywhere ? rand(-height * 0.2, height) : rand(-30, -8);
      flake.vx = 0;
      flake.phase = rand(0, Math.PI * 2);
      flake.swing = rand(0.5, 1.4);
      flake.amp = rand(8, 22);
      flake.rot = rand(0, Math.PI * 2);
      flake.spin = rand(-0.9, 0.9);
      flake.tilt = rand(0, Math.PI * 2); // покачивание: снежинка поворачивается в полёте
      return flake;
    };

    const flakeTarget = () =>
      Math.round(
        Math.min(width < 640 ? 55 : 130, (width * height) / 8500) *
          levelRef.current.count,
      );

    const applyLevel = () => {
      const target = flakeTarget();
      while (flakes.length < target) flakes.push(resetFlake({}, true));
      flakes.length = target;
      for (const flake of flakes)
        flake.speed =
          [24, 38, 54][flake.depth] * rand(0.8, 1.2) * levelRef.current.speed;
    };
    applyLevelRef.current = applyLevel;

    // ---------- слой сугробов ----------

    const documentHeight = () => {
      const body = document.body;
      const rect = body.getBoundingClientRect();
      const margin = parseFloat(getComputedStyle(body).marginBottom) || 0;
      return Math.max(height, rect.bottom + window.scrollY + margin);
    };

    // Держим слой сугробов вокруг видимой части страницы
    const placePileLayer = (force) => {
      const docHeight = documentHeight();
      const wantHeight = Math.min(height + PILE_MARGIN * 2, docHeight);
      const wantWidth = document.documentElement.clientWidth;
      if (force || wantHeight !== pileHeight || wantWidth !== pileWidth) {
        pileHeight = wantHeight;
        pileWidth = wantWidth;
        pileCanvas.width = Math.floor(pileWidth * pdpr);
        pileCanvas.height = Math.floor(pileHeight * pdpr);
        pileCanvas.style.width = `${pileWidth}px`;
        pileCanvas.style.height = `${pileHeight}px`;
        pileDirty = true;
      }
      const scrollY = window.scrollY;
      const visibleTop = scrollY - pileTop;
      if (
        force ||
        visibleTop < 120 ||
        visibleTop + height > pileHeight - 120 ||
        pileTop + pileHeight > docHeight
      ) {
        const next = Math.max(
          0,
          Math.min(scrollY - PILE_MARGIN, docHeight - pileHeight),
        );
        if (next !== pileTop) {
          pileTop = next;
          // Не top: его браузер считает сдвигом страницы (CLS)
          pileCanvas.style.transform = `translateY(${pileTop}px)`;
          pileDirty = true;
          return true;
        }
      }
      return false;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      applyLevel();
      placePileLayer(true);
      lastScan = 0;
    };

    // ---------- поиск поверхностей ----------

    const scan = (now) => {
      headerBottom = 0;
      for (const bar of document.querySelectorAll("header, nav")) {
        const position = getComputedStyle(bar).position;
        if (position !== "fixed" && position !== "sticky") continue;
        const rect = bar.getBoundingClientRect();
        if (rect.top <= 1 && rect.bottom < height / 2)
          headerBottom = Math.max(headerBottom, rect.bottom);
      }

      // Элементы внутри закреплённых/плавающих блоков не засыпаем
      const pinned = new Map();
      const isPinned = (el) => {
        const chain = [];
        let node = el;
        let result = false;
        while (node && node !== document.body) {
          if (pinned.has(node)) {
            result = pinned.get(node);
            break;
          }
          chain.push(node);
          const position = getComputedStyle(node).position;
          if (position === "fixed" || position === "sticky") {
            result = true;
            break;
          }
          node = node.parentElement;
        }
        for (const n of chain) pinned.set(n, result);
        return result;
      };

      // Внутри карточки (выше есть блок с фоном или рамкой) снег не лежит:
      // его закрывает верх самой карточки
      const insideCard = (el, rect) => {
        let node = el.parentElement;
        for (let depth = 0; node && depth < 8; depth++) {
          const tag = node.tagName;
          if (tag === "BODY" || tag === "MAIN" || tag === "SECTION")
            return false;
          const r = node.getBoundingClientRect();
          if (r.width > width * 0.92) return false;
          if (r.top < rect.top - 3 && isSolid(node, getComputedStyle(node)))
            return true;
          node = node.parentElement;
        }
        return false;
      };

      // Стили читаем один раз в несколько секунд на элемент: getComputedStyle
      // у сотен блоков каждую секунду давал заметные подтормаживания
      const classify = (el, rect) => {
        const style = getComputedStyle(el);
        const info = { ok: false, t: now };
        if (!isSolid(el, style)) return info;
        // Снег ложится на «предметы» (карточки, кнопки, картинки),
        // а не на фон секций во всю ширину страницы
        const rounded =
          parseFloat(style.borderTopLeftRadius) >= 4 ||
          parseFloat(style.borderTopRightRadius) >= 4;
        if (!rounded && el.tagName !== "IMG" && el.tagName !== "BUTTON")
          return info;
        if (el.closest(SKIP) || isPinned(el)) return info;
        // Картинка, вписанная с полями или с прозрачным фоном: её верхняя
        // кромка — пустота, снег висел бы в воздухе над предметом
        if (el.tagName === "IMG" && !looksOpaque(el, style)) return info;
        if (insideCard(el, rect)) return info;
        info.ok = true;
        // Родители, которые обрезают содержимое (сворачиваемые блоки, карусели):
        // если блок уехал за их край, его сугроб должен осыпаться
        info.clippers = [];
        for (
          let n = el.parentElement, d = 0;
          n && n !== document.body && d < 12;
          n = n.parentElement, d++
        ) {
          const ns = getComputedStyle(n);
          if (ns.overflowY !== "visible" || ns.overflowX !== "visible")
            info.clippers.push(n);
        }
        // Видимая форма угла: своё скругление или скругление обрезающего
        // родителя с той же кромкой (картинка в скруглённой рамке и т.п.)
        let left = cornerOf(style.borderTopLeftRadius, rect.width, rect.height);
        let right = cornerOf(style.borderTopRightRadius, rect.width, rect.height);
        for (const clip of info.clippers.slice(0, 4)) {
          const r = clip.getBoundingClientRect();
          if (Math.abs(r.top - rect.top) > 2) continue;
          const cs = getComputedStyle(clip);
          if (Math.abs(r.left - rect.left) <= 2) {
            const c = cornerOf(cs.borderTopLeftRadius, r.width, r.height);
            if (c.x > left.x) left = c;
          }
          if (Math.abs(r.right - rect.right) <= 2) {
            const c = cornerOf(cs.borderTopRightRadius, r.width, r.height);
            if (c.x > right.x) right = c;
          }
        }
        [info.left, info.right] = fitCorners(left, right, rect.width, rect.height);
        return info;
      };

      const found = [];
      const seen = new Set();
      const edges = new Map();
      const viewTop = pileTop - window.scrollY;
      for (const el of document.querySelectorAll(CANDIDATES)) {
        if (found.length >= MAX_SURFACES) break;
        const rect = el.getBoundingClientRect();
        if (rect.width < 44 || rect.height < 24) continue;
        if (rect.bottom < viewTop || rect.top > viewTop + pileHeight) continue;
        if (rect.width > width * 0.92) continue;
        let info = classes.get(el);
        if (!info || now - info.t > CLASS_TTL) {
          info = classify(el, rect);
          classes.set(el, info);
        }
        if (!info.ok) continue;
        // Прозрачность меняется анимациями появления — её проверяем всегда
        const style = getComputedStyle(el);
        if (style.visibility === "hidden" || Number(style.opacity) < 0.4)
          continue;
        // Спрятан родителем (прозрачный свёрнутый блок) — снег сюда не ложится
        if (isHidden(el)) continue;
        // Вложенные блоки с общей кромкой — одна поверхность; форму углов
        // берём самую скруглённую, иначе снег висит над углом в воздухе
        const key = `${Math.round(rect.left / 4)}:${Math.round(rect.top / 4)}`;
        const twin = edges.get(key);
        if (twin) {
          if (info.left.x > twin.left.x) twin.left = info.left;
          if (
            info.right.x > twin.right.x &&
            Math.abs(twin.edge - rect.right) <= 3
          )
            twin.right = info.right;
          continue;
        }
        seen.add(el);
        const surface = {
          el,
          clippers: info.clippers,
          left: info.left,
          right: info.right,
          edge: rect.right,
        };
        edges.set(key, surface);
        found.push(surface);
      }
      // Блоки, где снег уже лежит, держим всегда — после быстрой прокрутки
      // их сугробы видны сразу, а не через секунду
      for (const el of piled) {
        const state = states.get(el);
        if (!el.isConnected || !state || state.sum <= 0) {
          piled.delete(el);
          continue;
        }
        if (seen.has(el)) continue;
        found.push({
          el,
          clippers: classes.get(el)?.clippers || [],
          left: state.left,
          right: state.right,
        });
      }
      surfaces = found;
      pileDirty = true;
    };

    const stateFor = (surface, rect) => {
      const cells = Math.max(2, Math.ceil(rect.width / CELL));
      const capScale = levelRef.current.cap;
      let state = states.get(surface.el);
      if (
        !state ||
        state.cells !== cells ||
        state.shape !== cornerKey(surface)
      ) {
        state = {
          cells,
          left: surface.left,
          right: surface.right,
          shape: cornerKey(surface),
          base: makeBase(
            cells,
            rect.width,
            surface.left,
            surface.right,
          ),
          steep: null,
          spill: [0, 0],
          capShape: makeCap(cells, 1),
          capScale: 0,
          cap: new Float32Array(cells),
          pile: new Float32Array(cells),
          active: false,
          sum: 0,
          x: NaN,
          y: NaN,
        };
        state.steep = makeSteep(state.base);
        states.set(surface.el, state);
      }
      if (state.capScale !== capScale) {
        state.capScale = capScale;
        const maxHeight = Math.min(13, 4 + rect.width / 70) * capScale;
        for (let i = 0; i < cells; i++)
          state.cap[i] = state.capShape[i] * maxHeight;
        state.active = true;
      }
      return state;
    };

    // Снежинка ложится маленьким холмиком своей ширины
    const deposit = (state, x, volume) => {
      const center = x / CELL;
      const spread = 0.9;
      for (let k = -2; k <= 2; k++) {
        const i = Math.round(center) + k;
        if (i < 0 || i >= state.cells || state.steep[i]) continue;
        const w = Math.exp(-(k * k) / (2 * spread * spread));
        state.pile[i] = Math.min(
          state.cap[i] + 0.6,
          state.pile[i] + (volume * w) / 2.2,
        );
      }
      state.active = true;
      pileSoft = true;
    };

    // Комочек срывается с края и падает дальше
    const dropClump = (x, y, vx, amount) => {
      if (clumps.length > 260) return;
      clumps.push({
        x,
        y,
        vx: vx + rand(-12, 12),
        vy: rand(-10, 20),
        r: Math.min(2.6, 0.9 + amount * 0.6),
        volume: amount * 4,
      });
    };

    // Осыпание: снег стекает со склонов и скруглённых углов, лишнее срывается с края
    const relax = (state, rect, meltDt) => {
      const { pile, base, cells } = state;
      let moved = false;
      // Снег сползает понемногу за кадр — плавно, а не одним рывком
      for (let i = 0; i < cells - 1; i++) {
        const a = base[i] - pile[i]; // y верха снега (меньше — выше)
        const b = base[i + 1] - pile[i + 1];
        const diff = b - a;
        if (diff > REPOSE && pile[i] > 0.01) {
          const m = Math.min(pile[i], (diff - REPOSE) * SLIDE);
          pile[i] -= m;
          pile[i + 1] += m;
          moved = true;
        } else if (-diff > REPOSE && pile[i + 1] > 0.01) {
          const m = Math.min(pile[i + 1], (-diff - REPOSE) * SLIDE);
          pile[i + 1] -= m;
          pile[i] += m;
          moved = true;
        }
      }
      // С крутых участков углов снег соскальзывает — без «выступов» сбоку
      // Соскользнувший снег копится и срывается редким комком, а не струйкой
      const { steep, spill } = state;
      for (let i = 0; i < cells; i++) {
        if (!steep[i] || pile[i] <= 0.02) continue;
        const side = i < cells / 2 ? 0 : 1;
        // Соскальзывает быстрее, чем с края, но не мгновенно
        const slip = Math.min(pile[i], EDGE_RATE * 3);
        spill[side] += slip;
        pile[i] -= slip;
        moved = true;
        if (spill[side] > 1.6) {
          const dir = side ? 1 : -1;
          dropClump(
            side ? rect.right + 2 : rect.left - 2,
            rect.top + base[i],
            dir * 25,
            Math.min(spill[side], 3) * 0.5,
          );
          spill[side] = 0;
        }
      }
      // Края: удерживают немного, остальное падает вниз
      const edgeHold = EDGE_HOLD * Math.sqrt(levelRef.current.cap);
      const edges = [
        [0, -1, rect.left],
        [cells - 1, 1, rect.right],
      ];
      for (const [i, dir, x] of edges) {
        const hold = base[i] > 2 ? 0 : edgeHold;
        if (pile[i] > hold) {
          // За кадр срывается лишь чуть-чуть, мелкими комочками
          const extra = Math.min(pile[i] - hold, EDGE_RATE);
          pile[i] -= extra;
          const side = dir > 0 ? 1 : 0;
          spill[side] += extra;
          if (spill[side] > 0.9) {
            dropClump(x + dir * 2, rect.top + base[i] - pile[i], dir * 22, spill[side]);
            spill[side] = 0;
          }
          moved = true;
        }
      }
      // Тает понемногу; сверх «шапки» тает быстрее — сугроб не превращается в ровную полосу
      let sum = 0;
      const melt = MELT * levelRef.current.melt * meltDt;
      for (let i = 0; i < cells; i++) {
        let p = pile[i];
        if (p <= 0) continue;
        if (melt > 0) p -= melt * (p > state.cap[i] ? 3 : 1);
        pile[i] = p > 0.02 ? p : 0;
        sum += pile[i];
      }
      if (moved || melt > 0) pileSoft = true;
      state.sum = sum;
      state.active = moved;
    };

    // Мышь/палец сметает снег
    const sweep = (state, rect) => {
      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (!pointer.active || speed < 90 || state.sum <= 0) return;
      const radius = 34;
      if (pointer.y < rect.top - 30 || pointer.y > rect.top + 22) return;
      if (pointer.x < rect.left - radius || pointer.x > rect.right + radius)
        return;
      const from = Math.max(
        0,
        Math.floor((pointer.x - radius - rect.left) / CELL),
      );
      const to = Math.min(
        state.cells - 1,
        Math.ceil((pointer.x + radius - rect.left) / CELL),
      );
      let taken = 0;
      for (let i = from; i <= to; i++) {
        const p = state.pile[i];
        if (p <= 0.05) continue;
        const k = 1 - Math.abs(rect.left + i * CELL - pointer.x) / radius;
        if (k <= 0) continue;
        const removed = p * Math.min(1, k * 1.4);
        state.pile[i] -= removed;
        taken += removed;
        if (taken > 1.2 && clumps.length < 260) {
          clumps.push({
            x: rect.left + i * CELL,
            y: rect.top + state.base[i] - state.pile[i] - 1,
            vx: pointer.vx * rand(0.25, 0.5),
            vy: Math.min(-60, pointer.vy * 0.3) - rand(40, 140),
            r: rand(1, 2.2),
            volume: taken,
          });
          taken = 0;
        }
      }
      state.active = true;
      pileDirty = true;
    };

    // Гринч и Олаф вылезают из сугроба: снег в этом месте разгребается —
    // часть сдвигается по бокам, часть разлетается комочками (если burst).
    // detail: { x0, x1, y } — в координатах окна (y — верхний край блока)
    const onDig = (event) => {
      const { x0, x1, y, burst } = event.detail || {};
      if (!(x1 > x0)) return;
      for (const surface of surfaces) {
        const state = states.get(surface.el);
        if (!state || state.sum <= 0) continue;
        const rect = surface.el.getBoundingClientRect();
        if (Math.abs(rect.top - y) > 14) continue;
        if (rect.right < x0 || rect.left > x1) continue;
        const from = Math.max(0, Math.floor((x0 - rect.left) / CELL));
        const to = Math.min(state.cells - 1, Math.ceil((x1 - rect.left) / CELL));
        if (to < from) continue;
        let removed = 0;
        let taken = 0;
        for (let i = from; i <= to; i++) {
          const p = state.pile[i];
          if (p <= 0.05) continue;
          state.pile[i] = 0;
          removed += p;
          taken += p;
          if (burst && taken > 1.5 && clumps.length < 260) {
            const side = i - from < (to - from) / 2 ? -1 : 1;
            clumps.push({
              x: rect.left + i * CELL,
              y: rect.top + state.base[i] - p - 1,
              vx: side * rand(30, 110),
              vy: -rand(70, 170),
              r: rand(1, 2.2),
              volume: taken,
            });
            taken = 0;
          }
        }
        // Остальное сгребается валиком по краям ямки
        const keep = burst ? removed * 0.4 : removed;
        const width = Math.max(2, Math.round(10 / CELL));
        const heap = (start, dir) => {
          let n = 0;
          for (let k = 0; k < width; k++) {
            const i = start + dir * k;
            if (i >= 0 && i < state.cells && !state.steep[i]) n++;
          }
          if (!n) return;
          for (let k = 0; k < width; k++) {
            const i = start + dir * k;
            if (i >= 0 && i < state.cells && !state.steep[i])
              state.pile[i] += keep / 2 / n;
          }
        };
        heap(from - 1, -1);
        heap(to + 1, 1);
        let sum = 0;
        for (let i = 0; i < state.cells; i++) sum += state.pile[i];
        state.sum = sum;
        state.active = true;
        pileDirty = true;
      }
    };

    // ---------- рисование ----------

    // Сугроб рисуется в координатах слоя сугробов (left, top — кромка блока)
    const drawPile = (state, left, top, rectWidth) => {
      const { pile, base, cells } = state;
      const dark = sprites.dark;
      let i = 0;
      while (i < cells) {
        while (i < cells && pile[i] < 0.3) i++;
        if (i >= cells) break;
        const start = i;
        while (i < cells && pile[i] >= 0.3) i++;
        const end = i - 1;
        const xAt = (j) => left + Math.min(rectWidth, j * CELL + CELL / 2);

        // Верхний контур сглажен, нижний повторяет кромку блока и чуть заходит
        // на неё, чтобы снег лежал, а не висел над блоком
        const outline = new Path2D();
        let px = xAt(start) - CELL / 2;
        let py = top + base[start];
        outline.moveTo(px, py);
        for (let j = start; j <= end; j++) {
          const x = xAt(j);
          const y = top + base[j] - pile[j];
          outline.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
          px = x;
          py = y;
        }
        outline.quadraticCurveTo(px, py, xAt(end) + CELL / 2, top + base[end]);
        const path = new Path2D(outline);
        for (let j = end; j >= start; j--) {
          path.lineTo(xAt(j), top + base[j] + 2);
        }
        path.closePath();

        let peak = 0;
        for (let j = start; j <= end; j++) peak = Math.max(peak, pile[j]);
        const g = pctx.createLinearGradient(0, top - peak, 0, top + 1);
        g.addColorStop(0, "#ffffff");
        if (dark) {
          g.addColorStop(0.65, "#f4f8fd");
          g.addColorStop(1, "#dfe8f4");
        } else {
          g.addColorStop(0.55, "#f2f8ff");
          g.addColorStop(1, "#cfe2f9");
        }
        // Тень — тот же контур со сдвигом: размытие тени у канваса слишком дорогое
        // В тёмной теме тёмная полоска под снегом выглядела как щель — там тени нет
        if (!dark) {
          pctx.fillStyle = "rgba(40,90,160,0.22)";
          pctx.translate(0, 1.2);
          pctx.fill(path);
          pctx.translate(0, -1.2);
        }
        pctx.fillStyle = g;
        pctx.fill(path);
        pctx.strokeStyle = dark
          ? "rgba(150,180,220,0.45)"
          : "rgba(70,130,205,0.8)";
        pctx.lineWidth = dark ? 0.8 : 1.15;
        pctx.stroke(outline);
      }
    };

    const landOn = (rects, x, prevY, y) => {
      for (const item of rects) {
        const { rect, state } = item;
        if (x < rect.left || x > rect.right) continue;
        if (rect.top < headerBottom + 6 || rect.top > height) continue;
        const i = Math.min(
          state.cells - 1,
          Math.max(0, Math.floor((x - rect.left) / CELL)),
        );
        if (state.steep[i]) continue; // мимо крутого края угла
        const surfaceY = rect.top + state.base[i] - state.pile[i];
        if (prevY <= surfaceY && y >= surfaceY) return item;
      }
      return null;
    };

    const drawFlake = (flake) => {
      const pool = [sprites.dots, sprites.mid, sprites.near][flake.depth];
      const { canvas: img, full } = pool[flake.index] || pool[0];
      ctx.globalAlpha = flake.alpha;
      if (flake.depth === 0) {
        ctx.drawImage(img, flake.x - full / 2, flake.y - full / 2, full, full);
        return;
      }
      // Снежинка кувыркается: сжатие по одной оси даёт объём
      const squash = 0.55 + Math.abs(Math.cos(flake.tilt)) * 0.45;
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      ctx.translate(flake.x * dpr, flake.y * dpr);
      ctx.rotate(flake.rot);
      ctx.scale(dpr, dpr * squash);
      ctx.drawImage(img, -full / 2, -full / 2, full, full);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Блок спрятан за край родителя (например, свернули список)
    const isClipped = (surface, rect) => {
      for (const node of surface.clippers || []) {
        const r = node.getBoundingClientRect();
        // Видна меньше трети высоты или верх ушёл за край — блок спрятан
        const shown =
          Math.min(rect.bottom, r.bottom) - Math.max(rect.top, r.top);
        if (shown < rect.height / 3 || rect.top < r.top - 2) return true;
        if (rect.right < r.left || rect.left > r.right) return true;
      }
      return false;
    };

    // Блок спрятали (visibility, прозрачность) — например, свернули список
    const isHidden = (el) =>
      typeof el.checkVisibility === "function" &&
      !el.checkVisibility({ opacityProperty: true, visibilityProperty: true });

    const clearPile = (state) => {
      state.pile.fill(0);
      state.spill[0] = state.spill[1] = 0;
      state.sum = 0;
      pileDirty = true;
    };

    // Блок спрятали: снег за несколько кадров осыпается комочками и тает,
    // а не пропадает разом
    const shakeOff = (state, rect) => {
      const step = Math.max(1, Math.round(state.cells / 8));
      const share = 1 - FADE;
      let sum = 0;
      for (let i = 0; i < state.cells; i += step) {
        let amount = 0;
        for (let j = i; j < Math.min(state.cells, i + step); j++) {
          const lost = state.pile[j] * share;
          amount += lost;
          state.pile[j] -= lost;
          if (state.pile[j] < 0.05) state.pile[j] = 0;
          sum += state.pile[j];
        }
        if (amount > 0.35 && Math.random() < 0.5) {
          dropClump(
            rect.left + (i + step / 2) * CELL,
            rect.top + state.base[i] - state.pile[i],
            rand(-16, 16),
            Math.min(amount / step, 2),
          );
        }
      }
      state.sum = sum;
      state.active = false;
      if (sum < 0.5) clearPile(state);
      pileDirty = true;
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      const lv = levelRef.current;
      // Поверхности ищем раз в секунду, а при быстрой прокрутке — сразу,
      // чтобы новые блоки начинали принимать снег без задержки
      const layerMoved = placePileLayer(false);
      const scrolled = Math.abs(window.scrollY - scanScrollY) > 300;
      if (
        now - lastScan > 1000 ||
        ((layerMoved || scrolled) && now - lastScan > 120)
      ) {
        lastScan = now;
        scanScrollY = window.scrollY;
        scan(now);
      }
      // Ветер с порывами; в метель — сильный и косой
      const gust = Math.max(0, Math.sin(now / 3100) * Math.sin(now / 1700));
      wind =
        (Math.sin(now / 7000) * 10 + Math.sin(now / 2300) * 4) * lv.wind +
        (lv.wind > 2 ? 40 + gust * 70 : 0);
      ctx.clearRect(0, 0, width, height);

      if (now - pointer.t > 70) {
        pointer.vx *= 0.75;
        pointer.vy *= 0.75;
      }

      // Таяние — раз в полсекунды, чтобы не перерисовывать сугробы каждый кадр
      let meltDt = 0;
      if (now - lastMelt > 500) {
        meltDt = lastMelt ? Math.min(1, (now - lastMelt) / 1000) : 0;
        lastMelt = now;
      }

      // Сугробы: физика в координатах окна, рисование — в координатах страницы
      const offsetY = window.scrollY - pileTop;
      const rects = [];
      // Скрытие через прозрачность/visibility проверяем 10 раз в секунду
      const checkVisible = now - lastVisCheck > 100;
      if (checkVisible) lastVisCheck = now;
      for (const surface of surfaces) {
        const rect = surface.el.getBoundingClientRect();
        const known = states.get(surface.el);
        if (rect.width < 44 || rect.height < 2) {
          // Блок скрыли — снег с него пропадает, а не ждёт его возвращения
          if (known && known.sum > 0) clearPile(known);
          continue;
        }
        if (
          known &&
          known.sum > 0 &&
          (isClipped(surface, rect) || (checkVisible && isHidden(surface.el)))
        ) {
          shakeOff(known, rect);
          if (known.sum > 0) rects.push({ rect, state: known, surface });
          continue;
        }
        const state = stateFor(surface, rect);
        // Целые пиксели: дробные сдвиги при прокрутке давали дрожание и лишние перерисовки
        const x = Math.round(rect.left);
        const y = Math.round(rect.top + offsetY);
        if (state.x !== x || state.y !== y) {
          // Блок сдвинулся (карусель, наведение, подгрузка) — сугроб едет вместе с ним
          if (state.sum > 0) pileDirty = true;
          state.x = x;
          state.y = y;
        }
        sweep(state, rect);
        if (state.active || (meltDt && state.sum > 0)) {
          relax(state, rect, meltDt);
          if (state.sum > 0) piled.add(surface.el);
        }
        rects.push({ rect, state, surface });
      }

      // Под закреплённой шапкой снега не видно: при прокрутке подрезаем по её краю
      if (headerBottom > 0 && window.scrollY !== lastScrollY) pileDirty = true;
      lastScrollY = window.scrollY;

      if (pileDirty || (pileSoft && now - lastPileDraw > 50)) {
        pileDirty = false;
        pileSoft = false;
        lastPileDraw = now;
        pctx.setTransform(pdpr, 0, 0, pdpr, 0, 0);
        pctx.clearRect(0, 0, pileWidth, pileHeight);
        pctx.save();
        const clipTop = Math.max(0, offsetY + headerBottom);
        pctx.beginPath();
        pctx.rect(0, clipTop, pileWidth, pileHeight - clipTop);
        pctx.clip();
        for (const { rect, state } of rects) {
          if (state.sum <= 0) continue;
          if (state.y < -20 || state.y > pileHeight + 20) continue;
          drawPile(state, state.x, state.y, rect.width);
        }
        pctx.restore();
      }

      // Снежинки
      for (const flake of flakes) {
        const prevY = flake.y;
        flake.phase += dt * flake.swing;
        flake.rot += dt * flake.spin;
        flake.tilt += dt * flake.spin * 1.3;
        flake.vx *= 0.95;

        const dx = flake.x - pointer.x;
        const dy = flake.y - pointer.y;
        const dist2 = dx * dx + dy * dy;
        if (pointer.active && dist2 < 80 * 80) {
          const dist = Math.sqrt(dist2) || 1;
          const force = (1 - dist / 80) * 700;
          flake.vx += (dx / dist) * force * dt + pointer.vx * 0.3 * dt;
          flake.y += (dy / dist) * force * dt * 0.2;
        }

        const depthWind = wind * (0.5 + flake.depth * 0.4);
        flake.x +=
          (depthWind + Math.sin(flake.phase) * flake.amp * 0.6 + flake.vx) * dt;
        flake.y += flake.speed * dt;

        if (flake.y > height + 12 || flake.x < -60 || flake.x > width + 60) {
          resetFlake(flake, false);
          // При сильном ветре снег прилетает и сбоку
          if (wind > 30 && Math.random() < 0.5) {
            flake.x = rand(-50, -10);
            flake.y = rand(-20, height * 0.8);
          }
          continue;
        }

        // Дальний слой — «за» сайтом, на блоки не садится
        if (flake.depth > 0) {
          const hit = landOn(rects, flake.x, prevY, flake.y);
          if (hit) {
            deposit(
              hit.state,
              flake.x - hit.rect.left,
              flake.size * 0.9 * lv.settle,
            );
            resetFlake(flake, false);
            continue;
          }
        }
        drawFlake(flake);
      }
      ctx.globalAlpha = 1;

      // Комочки летят по дуге и могут лечь на блок ниже
      for (let i = clumps.length - 1; i >= 0; i--) {
        const c = clumps[i];
        const prevY = c.y;
        c.vy += 520 * dt;
        c.vx *= 0.985;
        c.x += c.vx * dt;
        c.y += c.vy * dt;
        if (c.y > height + 10 || c.x < -20 || c.x > width + 20) {
          clumps.splice(i, 1);
          continue;
        }
        if (c.vy > 0) {
          const hit = landOn(rects, c.x, prevY, c.y);
          if (hit) {
            deposit(hit.state, c.x - hit.rect.left, c.volume);
            clumps.splice(i, 1);
            continue;
          }
        }
        const img = sprites.dots[c.r > 1.8 ? 2 : 1];
        ctx.drawImage(
          img.canvas,
          c.x - img.full / 2,
          c.y - img.full / 2,
          img.full,
          img.full,
        );
      }

      raf = requestAnimationFrame(frame);
    };

    const onPointerMove = (event) => {
      const now = performance.now();
      const dt = Math.max(0.008, (now - pointer.t) / 1000);
      if (pointer.active && dt < 0.2) {
        pointer.vx = (event.clientX - pointer.x) / dt;
        pointer.vy = (event.clientY - pointer.y) / dt;
      }
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.t = now;
      pointer.active = true;
    };
    const onPointerLeave = () => {
      pointer.active = false;
      pointer.x = pointer.y = -999;
    };
    const onPointerUp = (event) => {
      if (event.pointerType !== "mouse") onPointerLeave();
    };

    // Смена темы — перерисовываем снежинки и сугробы в нужных цветах
    const themeObserver = new MutationObserver(() => {
      if (isDarkTheme() === sprites.dark) return;
      sprites = makeSprites(dpr);
      pileDirty = true;
    });
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);
    window.addEventListener("winter-peek-dig", onDig);

    return () => {
      cancelAnimationFrame(raf);
      themeObserver.disconnect();
      pileCanvas.remove();
      applyLevelRef.current = null;
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("winter-peek-dig", onDig);
      document.documentElement.removeEventListener(
        "pointerleave",
        onPointerLeave,
      );
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{
        position: "fixed",
        inset: 0,
        width: "100vw",
        height: "100vh",
        pointerEvents: "none",
        zIndex: 9990,
      }}
    />
  );
}
