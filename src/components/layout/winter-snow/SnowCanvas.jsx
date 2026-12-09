"use client";
import { useEffect, useRef } from "react";

/* Снег на всём сайте.
   Снежинки падают, налипают на верхние кромки карточек, кнопок и картинок
   (с учётом скруглённых углов), осыпаются со склонов и краёв, тают.
   Мышкой (или пальцем) снег можно смахнуть — комочки разлетаются и падают дальше. */

// Кандидаты в поверхности: карточки, кнопки, картинки. Текст снегом не засыпаем.
const CANDIDATES =
  "body div, body section, body article, body aside, body a, body li, body form, body button, body img, body footer";
// Шапка, модалки, плавающие кнопки и декорации
const SKIP =
  "header, [role='dialog'], [aria-modal='true'], [aria-hidden='true'], .bt-wm-logo, canvas";

const CELL = 3; // ширина ячейки сугроба, px
const MAX_SURFACES = 70;
const REPOSE = 1.15; // максимальный перепад между соседними ячейками (угол осыпания)
const EDGE_HOLD = 1.6; // сколько снега удерживает край, прежде чем он сорвётся вниз
const MELT = 0.012; // px в секунду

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

// ---------- снежинки ----------

const makeCanvas = (size, dpr) => {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = Math.ceil(size * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  return { canvas, ctx };
};

// Мягкий снежный комочек: белый с еле заметной голубой тенью, видно и на белом фоне
const makeSoft = (radius, dpr) => {
  const full = radius * 2 + 6;
  const { canvas, ctx } = makeCanvas(full, dpr);
  const c = full / 2;
  ctx.shadowColor = "rgba(40,70,120,0.6)";
  ctx.shadowBlur = 2;
  const g = ctx.createRadialGradient(c, c, 0, c, c, radius);
  g.addColorStop(0, "rgba(255,255,255,1)");
  g.addColorStop(0.5, "rgba(248,251,255,1)");
  g.addColorStop(1, "rgba(200,218,242,1)");
  ctx.fillStyle = g;
  ctx.beginPath();
  ctx.arc(c, c, radius, 0, Math.PI * 2);
  ctx.fill();
  return { canvas, full };
};

// Шестилучевая снежинка с веточками
const makeCrystal = (radius, dpr) => {
  const full = radius * 2 + 6;
  const { canvas, ctx } = makeCanvas(full, dpr);
  const c = full / 2;
  ctx.translate(c, c);
  ctx.strokeStyle = "#ffffff";
  ctx.lineCap = "round";
  ctx.lineWidth = Math.max(1.2, radius / 5);
  ctx.shadowColor = "rgba(35,65,115,0.7)";
  ctx.shadowBlur = 1.8;
  for (let k = 0; k < 6; k++) {
    ctx.save();
    ctx.rotate((Math.PI / 3) * k);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -radius);
    for (const at of [0.45, 0.72]) {
      const len = radius * (at === 0.45 ? 0.34 : 0.24);
      ctx.moveTo(0, -radius * at);
      ctx.lineTo(-len * 0.8, -radius * at - len);
      ctx.moveTo(0, -radius * at);
      ctx.lineTo(len * 0.8, -radius * at - len);
    }
    ctx.stroke();
    ctx.restore();
  }
  ctx.fillStyle = "#ffffff";
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(1, radius / 5), 0, Math.PI * 2);
  ctx.fill();
  return { canvas, full };
};

// ---------- поверхности ----------

// Профиль верхней кромки с учётом скругления углов: на сколько px кромка ниже top
const makeBase = (cells, width, radiusLeft, radiusRight) => {
  const base = new Float32Array(cells);
  for (let i = 0; i < cells; i++) {
    const x = Math.min(width, i * CELL + CELL / 2);
    let dy = 0;
    if (radiusLeft > 0 && x < radiusLeft) {
      const d = radiusLeft - x;
      dy = radiusLeft - Math.sqrt(Math.max(0, radiusLeft * radiusLeft - d * d));
    } else if (radiusRight > 0 && x > width - radiusRight) {
      const d = x - (width - radiusRight);
      dy =
        radiusRight - Math.sqrt(Math.max(0, radiusRight * radiusRight - d * d));
    }
    base[i] = dy;
  }
  return base;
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

export default function SnowCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let flakes = [];
    let surfaces = [];
    let raf = 0;
    let lastScan = 0;
    let lastTime = performance.now();
    let headerBottom = 0;
    let wind = 0;
    const states = new WeakMap(); // элемент → состояние сугроба
    const clumps = []; // комочки: сорвавшиеся с края и сметённые мышкой
    const pointer = { x: -999, y: -999, vx: 0, vy: 0, active: false, t: 0 };

    const soft = [1.7, 2.3, 3].map((r) => makeSoft(r, dpr));
    const crystals = [3.5, 4.5, 5.5].map((r) => makeCrystal(r, dpr));

    // Три слоя глубины: дальние — мелкие и медленные, ближние — крупные снежинки
    const resetFlake = (flake, anywhere) => {
      const layer = Math.random();
      flake.depth = layer < 0.5 ? 0 : layer < 0.85 ? 1 : 2;
      if (flake.depth === 2) {
        flake.sprite = crystals[Math.floor(Math.random() * crystals.length)];
        flake.size = flake.sprite.full * 0.5;
      } else {
        flake.sprite = soft[flake.depth === 0 ? 0 : 1 + (Math.random() < 0.5)];
        flake.size = flake.sprite.full * 0.35;
      }
      flake.alpha = [0.7, 0.92, 1][flake.depth];
      flake.speed = [26, 42, 58][flake.depth] * rand(0.8, 1.2);
      flake.x = rand(-20, width + 20);
      flake.y = anywhere ? rand(-height * 0.2, height) : rand(-30, -8);
      flake.vx = 0;
      flake.phase = rand(0, Math.PI * 2);
      flake.swing = rand(0.5, 1.4);
      flake.amp = rand(8, 22);
      flake.rot = rand(0, Math.PI * 2);
      flake.spin = rand(-0.8, 0.8);
      return flake;
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const target = Math.round(
        Math.min(width < 640 ? 55 : 130, (width * height) / 8500),
      );
      while (flakes.length < target) flakes.push(resetFlake({}, true));
      flakes.length = target;
      lastScan = 0;
    };

    // ---------- поиск поверхностей ----------

    const scan = () => {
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

      const found = [];
      const edges = new Set();
      for (const el of document.querySelectorAll(CANDIDATES)) {
        if (found.length >= MAX_SURFACES) break;
        const rect = el.getBoundingClientRect();
        if (rect.width < 44 || rect.height < 24) continue;
        if (rect.bottom < 0 || rect.top > height + 60) continue;
        if (rect.top < headerBottom - 4) continue;
        const style = getComputedStyle(el);
        if (style.visibility === "hidden" || Number(style.opacity) < 0.4)
          continue;
        if (!isSolid(el, style)) continue;
        // Снег ложится на «предметы» (карточки, кнопки, картинки),
        // а не на фон секций во всю ширину страницы
        const rounded = parseFloat(style.borderTopLeftRadius) >= 4;
        if (!rounded && el.tagName !== "IMG" && el.tagName !== "BUTTON")
          continue;
        if (rect.width > width * 0.92) continue;
        if (el.closest(SKIP) || isPinned(el)) continue;
        // Вложенные блоки с общей кромкой — одна поверхность
        const key = `${Math.round(rect.left / 4)}:${Math.round(rect.top / 4)}`;
        if (edges.has(key)) continue;
        // Внутри карточки снег не лежит: там его закрывает сама карточка
        if (
          found.some(
            (outer) =>
              outer.el.contains(el) &&
              rect.top > outer.el.getBoundingClientRect().top + 4 &&
              outer.el.tagName !== "SECTION" &&
              outer.big !== true,
          )
        )
          continue;
        edges.add(key);
        const radius = Math.min(
          parseFloat(style.borderTopLeftRadius) || 0,
          rect.height / 2,
          rect.width / 2,
        );
        const radiusRight = Math.min(
          parseFloat(style.borderTopRightRadius) || 0,
          rect.height / 2,
          rect.width / 2,
        );
        found.push({
          el,
          radius,
          radiusRight,
          big: rect.height > height * 0.8 || rect.width > width * 0.95,
        });
      }
      surfaces = found;
    };

    const stateFor = (surface, rect) => {
      const cells = Math.max(2, Math.ceil(rect.width / CELL));
      let state = states.get(surface.el);
      if (
        !state ||
        state.cells !== cells ||
        state.radius !== surface.radius ||
        state.radiusRight !== surface.radiusRight
      ) {
        const maxHeight = Math.min(13, 4 + rect.width / 70);
        state = {
          cells,
          radius: surface.radius,
          radiusRight: surface.radiusRight,
          base: makeBase(
            cells,
            rect.width,
            surface.radius,
            surface.radiusRight,
          ),
          cap: makeCap(cells, maxHeight),
          pile: new Float32Array(cells),
          active: false,
          sum: 0,
        };
        states.set(surface.el, state);
      }
      return state;
    };

    // Снежинка ложится маленьким холмиком своей ширины
    const deposit = (state, x, volume) => {
      const center = x / CELL;
      const spread = 0.9;
      for (let k = -2; k <= 2; k++) {
        const i = Math.round(center) + k;
        if (i < 0 || i >= state.cells) continue;
        const w = Math.exp(-(k * k) / (2 * spread * spread));
        state.pile[i] = Math.min(
          state.cap[i] + 0.6,
          state.pile[i] + (volume * w) / 2.2,
        );
      }
      state.active = true;
    };

    // Комочек срывается с края и падает дальше
    const dropClump = (x, y, vx, amount) => {
      if (clumps.length > 220) return;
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
    const relax = (state, rect, dt) => {
      const { pile, base, cells } = state;
      let moved = false;
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 0; i < cells - 1; i++) {
          const a = base[i] - pile[i]; // y верха снега (меньше — выше)
          const b = base[i + 1] - pile[i + 1];
          const diff = b - a;
          if (diff > REPOSE && pile[i] > 0.01) {
            const m = Math.min(pile[i], (diff - REPOSE) / 2);
            pile[i] -= m;
            pile[i + 1] += m;
            moved = true;
          } else if (-diff > REPOSE && pile[i + 1] > 0.01) {
            const m = Math.min(pile[i + 1], (-diff - REPOSE) / 2);
            pile[i + 1] -= m;
            pile[i] += m;
            moved = true;
          }
        }
      }
      // Края: удерживают немного, остальное падает вниз
      const edges = [
        [0, -1, rect.left],
        [cells - 1, 1, rect.right],
      ];
      for (const [i, dir, x] of edges) {
        const hold = base[i] > 2 ? EDGE_HOLD * 0.4 : EDGE_HOLD;
        if (pile[i] > hold) {
          const extra = pile[i] - hold;
          pile[i] = hold;
          dropClump(x + dir * 2, rect.top + base[i] - pile[i], dir * 30, extra);
          moved = true;
        }
      }
      // Тает понемногу; сверх «шапки» тает быстрее — сугроб не превращается в ровную полосу
      let sum = 0;
      for (let i = 0; i < cells; i++) {
        let p = pile[i];
        if (p <= 0) continue;
        p -= MELT * dt * (p > state.cap[i] ? 6 : 1);
        pile[i] = p > 0.02 ? p : 0;
        sum += pile[i];
      }
      state.sum = sum;
      state.active = moved || sum > 0;
    };

    // Мышь/палец сметает снег
    const sweep = (state, rect) => {
      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (!pointer.active || speed < 90 || state.sum <= 0) return;
      const radius = 34;
      if (pointer.y < rect.top - 26 || pointer.y > rect.top + 22) return;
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
        if (taken > 1.2 && clumps.length < 220) {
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
    };

    // ---------- рисование ----------

    const drawPile = (state, rect) => {
      const { pile, base, cells } = state;
      let i = 0;
      while (i < cells) {
        while (i < cells && pile[i] < 0.3) i++;
        if (i >= cells) break;
        const start = i;
        while (i < cells && pile[i] >= 0.3) i++;
        const end = i - 1;
        const xAt = (j) =>
          rect.left + Math.min(rect.width, j * CELL + CELL / 2);

        // Верхний контур сглажен, нижний повторяет кромку блока и чуть заходит
        // на неё, чтобы снег лежал, а не висел над блоком
        const top = new Path2D();
        let px = xAt(start) - CELL / 2;
        let py = rect.top + base[start];
        top.moveTo(px, py);
        for (let j = start; j <= end; j++) {
          const x = xAt(j);
          const y = rect.top + base[j] - pile[j];
          top.quadraticCurveTo(px, py, (px + x) / 2, (py + y) / 2);
          px = x;
          py = y;
        }
        top.quadraticCurveTo(px, py, xAt(end) + CELL / 2, rect.top + base[end]);
        const path = new Path2D(top);
        for (let j = end; j >= start; j--) {
          path.lineTo(xAt(j), rect.top + base[j] + 1.2);
        }
        path.closePath();

        let peak = 0;
        for (let j = start; j <= end; j++) peak = Math.max(peak, pile[j]);
        const g = ctx.createLinearGradient(0, rect.top - peak, 0, rect.top + 1);
        g.addColorStop(0, "#ffffff");
        g.addColorStop(0.65, "#f4f8fd");
        g.addColorStop(1, "#dfe8f4");
        ctx.fillStyle = g;
        ctx.shadowColor = "rgba(50,80,130,0.28)";
        ctx.shadowBlur = 3;
        ctx.shadowOffsetY = 1;
        ctx.fill(path);
        ctx.shadowColor = "transparent";
        ctx.strokeStyle = "rgba(120,150,195,0.35)";
        ctx.lineWidth = 0.8;
        ctx.stroke(top);
      }
    };

    const landOn = (rects, x, prevY, y) => {
      for (const item of rects) {
        const { rect, state } = item;
        if (x < rect.left || x > rect.right) continue;
        const i = Math.min(
          state.cells - 1,
          Math.max(0, Math.floor((x - rect.left) / CELL)),
        );
        const surfaceY = rect.top + state.base[i] - state.pile[i];
        if (prevY <= surfaceY && y >= surfaceY) return item;
      }
      return null;
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (now - lastScan > 1000) {
        lastScan = now;
        scan();
      }
      wind = Math.sin(now / 7000) * 10 + Math.sin(now / 2300) * 4;
      ctx.clearRect(0, 0, width, height);

      if (now - pointer.t > 70) {
        pointer.vx *= 0.75;
        pointer.vy *= 0.75;
      }

      // Сугробы
      const rects = [];
      for (const surface of surfaces) {
        const rect = surface.el.getBoundingClientRect();
        if (rect.width < 44 || rect.top < headerBottom + 6 || rect.top > height)
          continue;
        const state = stateFor(surface, rect);
        sweep(state, rect);
        if (state.active) relax(state, rect, dt);
        if (state.sum > 0) drawPile(state, rect);
        rects.push({ rect, state });
      }

      // Снежинки
      for (const flake of flakes) {
        const prevY = flake.y;
        flake.phase += dt * flake.swing;
        flake.rot += dt * flake.spin;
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

        if (flake.y > height + 12 || flake.x < -40 || flake.x > width + 40) {
          resetFlake(flake, false);
          continue;
        }

        // Дальний слой — «за» сайтом, на блоки не садится
        if (flake.depth > 0) {
          const hit = landOn(rects, flake.x, prevY, flake.y);
          if (hit) {
            deposit(hit.state, flake.x - hit.rect.left, flake.size * 0.9);
            resetFlake(flake, false);
            continue;
          }
        }

        const { canvas: img, full } = flake.sprite;
        ctx.globalAlpha = flake.alpha;
        if (flake.depth === 2) {
          ctx.save();
          ctx.translate(flake.x, flake.y);
          ctx.rotate(flake.rot);
          ctx.drawImage(img, -full / 2, -full / 2, full, full);
          ctx.restore();
        } else {
          ctx.drawImage(
            img,
            flake.x - full / 2,
            flake.y - full / 2,
            full,
            full,
          );
        }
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
        const img = soft[c.r > 1.8 ? 2 : 1];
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

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerUp, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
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
