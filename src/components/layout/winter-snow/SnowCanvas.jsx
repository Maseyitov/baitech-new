"use client";
import { useEffect, useRef } from "react";

// Куда может налипать снег: заголовки, кнопки, картинки и всё, что выглядит как
// карточка (скругление + фон, тень или рамка). Сугроб рисуется над кромкой,
// поэтому текст внутри блока он не закрывает.
const ALWAYS = "main h1, main h2, main h3, main button, main img, main svg";
const CANDIDATES =
  "main div, main section, main article, main a, main li, main form, footer";

const CELL = 4; // ширина ячейки сугроба, px
const MAX_SURFACES = 60;
// Модалки и декорации (летающие логотипы и т.п.) снегом не засыпаем
const SKIP =
  "[role='dialog'], [aria-modal='true'], [aria-hidden='true'], .bt-wm-logo";

const rand = (min, max) => min + Math.random() * (max - min);

// Снежинка рисуется один раз в отдельный холст: с голубоватой тенью она видна и на белом фоне
const makeSprite = (size, dpr) => {
  const pad = 4;
  const full = (size + pad) * 2;
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = Math.ceil(full * dpr);
  const ctx = canvas.getContext("2d");
  ctx.scale(dpr, dpr);
  const c = full / 2;
  const glow = ctx.createRadialGradient(c, c, 0, c, c, size + pad);
  glow.addColorStop(0, "rgba(246,250,255,1)");
  glow.addColorStop(0.35, "rgba(226,236,250,1)");
  glow.addColorStop(0.6, "rgba(196,215,240,0.85)");
  glow.addColorStop(1, "rgba(196,215,240,0)");
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(c, c, size + pad, 0, Math.PI * 2);
  ctx.fill();
  return { canvas, full };
};

const inView = (rect, vh) =>
  rect.width >= 60 &&
  rect.height >= 18 &&
  rect.bottom > -40 &&
  rect.top < vh + 40;

const isVisible = (style) =>
  style.visibility !== "hidden" &&
  Number(style.opacity) >= 0.3 &&
  style.position !== "fixed" &&
  style.position !== "sticky";

const hasAlpha = (color) => {
  const match = color.match(/rgba?\(([^)]+)\)/);
  if (!match) return false;
  const parts = match[1].split(/[ ,/]+/).filter(Boolean);
  return parts.length < 4 || Number(parts[3]) > 0.05;
};

const looksLikeCard = (style) =>
  parseFloat(style.borderTopLeftRadius) >= 6 &&
  (hasAlpha(style.backgroundColor) ||
    style.backgroundImage !== "none" ||
    style.boxShadow !== "none" ||
    parseFloat(style.borderTopWidth) > 0);

// У заголовка снег лежит только над первой строкой текста, а не над всем блоком
const firstLine = (el, rect) => {
  const range = document.createRange();
  range.selectNodeContents(el);
  const line = range.getClientRects()[0];
  if (!line || line.width < 20) return null;
  return {
    left: line.left - rect.left,
    top: line.top - rect.top,
    width: line.width,
  };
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
    const piles = new WeakMap(); // элемент → высоты сугроба по ячейкам
    const bits = []; // снег, сметённый мышкой
    const pointer = { x: -999, y: -999, vx: 0, vy: 0, active: false, t: 0 };

    const sprites = [2, 3, 4].map((size) => makeSprite(size, dpr));

    const resetFlake = (flake, top) => {
      flake.x = rand(0, width);
      flake.y = top ? rand(-height, 0) : rand(-40, -10);
      flake.r = rand(1.4, 3.6);
      flake.sprite = sprites[flake.r < 2.2 ? 0 : flake.r < 3 ? 1 : 2];
      flake.vy = rand(28, 62) * (0.6 + flake.r / 6);
      flake.vx = 0;
      flake.drift = rand(-14, 14);
      flake.phase = rand(0, Math.PI * 2);
      flake.swing = rand(0.6, 1.6);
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
        Math.min(width < 640 ? 45 : 110, (width * height) / 11000),
      );
      while (flakes.length < target) flakes.push(resetFlake({}, true));
      flakes.length = target;
      lastScan = 0;
    };

    let headerBottom = 0;

    const scan = () => {
      // Сугробы под закреплённой шапкой не рисуем, чтобы они не лезли поверх неё
      headerBottom = 0;
      for (const bar of document.querySelectorAll("header, nav")) {
        const position = getComputedStyle(bar).position;
        if (position !== "fixed" && position !== "sticky") continue;
        const rect = bar.getBoundingClientRect();
        if (rect.top <= 0 && rect.bottom < height / 2)
          headerBottom = Math.max(headerBottom, rect.bottom);
      }
      const found = [];
      const edges = new Set();
      const add = (el, rect, max, shape, card) => {
        const left = rect.left + (shape?.left || 0);
        const top = rect.top + (shape?.top || 0);
        // Вложенные блоки с общей кромкой считаем одной поверхностью
        const key = `${Math.round(left / 3)}:${Math.round(top / 3)}`;
        if (edges.has(key)) return;
        edges.add(key);
        found.push({ el, max, shape, card });
      };
      // Обходим в порядке документа: сначала внешний блок, потом вложенные.
      // Заголовки, кнопки и картинки внутри карточки не засыпаем —
      // снег лежит на кромках самих карточек.
      for (const el of document.querySelectorAll(`${ALWAYS}, ${CANDIDATES}`)) {
        if (found.length >= MAX_SURFACES) break;
        const rect = el.getBoundingClientRect();
        if (!inView(rect, height)) continue;
        const style = getComputedStyle(el);
        const isCard =
          rect.width >= 100 && rect.height >= 40 && looksLikeCard(style);
        if (!isCard && !el.matches(ALWAYS)) continue;
        if (!isVisible(style) || el.closest(SKIP)) continue;
        if (isCard) {
          add(el, rect, 12, null, true);
          continue;
        }
        if (
          found.some(
            (outer) =>
              outer.card &&
              outer.el.contains(el) &&
              rect.top > outer.el.getBoundingClientRect().top + 4,
          )
        )
          continue;
        const isText = /^H[1-6]$/.test(el.tagName);
        const shape = isText ? firstLine(el, rect) : null;
        if (isText && !shape) continue;
        add(el, rect, isText ? 5 : 9, shape, false);
      }
      surfaces = found;
    };

    const pileFor = (surface, rect) => {
      const cells = Math.max(1, Math.ceil(rect.width / CELL));
      let pile = piles.get(surface.el);
      if (!pile || pile.length !== cells) {
        pile = new Float32Array(cells);
        piles.set(surface.el, pile);
      }
      return pile;
    };

    const addSnow = (pile, index, amount, max) => {
      // Сугроб растёт мягким холмиком: соседние ячейки получают меньше
      for (let k = -2; k <= 2; k++) {
        const i = index + k;
        if (i < 0 || i >= pile.length) continue;
        const edge = i < 2 || i > pile.length - 3 ? 0.5 : 1;
        const limit = max * edge;
        pile[i] = Math.min(limit, pile[i] + amount * (1 - Math.abs(k) * 0.3));
      }
    };

    const sweep = (rect, pile, dt) => {
      const speed = Math.hypot(pointer.vx, pointer.vy);
      if (!pointer.active || speed < 120) return;
      const radius = 46;
      if (pointer.y < rect.top - radius || pointer.y > rect.top + radius) return;
      const from = Math.max(0, Math.floor((pointer.x - radius - rect.left) / CELL));
      const to = Math.min(
        pile.length - 1,
        Math.ceil((pointer.x + radius - rect.left) / CELL),
      );
      for (let i = from; i <= to; i++) {
        if (pile[i] < 0.3) continue;
        const removed = Math.min(pile[i], pile[i] * 8 * dt + 0.6);
        pile[i] -= removed;
        if (bits.length < 260 && Math.random() < 0.55) {
          bits.push({
            x: rect.left + i * CELL + CELL / 2,
            y: rect.top - pile[i] - 1,
            vx: pointer.vx * rand(0.15, 0.35) + rand(-30, 30),
            vy: pointer.vy * rand(0.1, 0.25) - rand(60, 160),
            r: rand(1, 2.4),
            life: 1,
          });
        }
      }
    };

    const drawPile = (rect, pile) => {
      let has = false;
      for (let i = 0; i < pile.length; i++) {
        if (pile[i] > 0.4) {
          has = true;
          break;
        }
      }
      if (!has) return;
      const left = rect.left;
      const top = rect.top + 1;
      // Верхняя линия сугроба обводится, нижняя (по кромке блока) — нет
      const curve = new Path2D();
      let prevX = left;
      let prevY = top - pile[0];
      curve.moveTo(prevX, prevY);
      for (let i = 1; i < pile.length; i++) {
        const x = Math.min(left + i * CELL, rect.right);
        const y = top - pile[i];
        curve.quadraticCurveTo(prevX, prevY, (prevX + x) / 2, (prevY + y) / 2);
        prevX = x;
        prevY = y;
      }
      curve.lineTo(rect.right, prevY);
      const body = new Path2D();
      body.moveTo(left, top);
      body.lineTo(left, top - pile[0]);
      body.addPath(curve);
      body.lineTo(rect.right, top);
      body.closePath();
      ctx.fill(body);
      ctx.stroke(curve);
    };

    const frame = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      if (now - lastScan > 900) {
        lastScan = now;
        scan();
      }
      ctx.clearRect(0, 0, width, height);

      // Поверхности и сугробы
      const rects = [];
      ctx.fillStyle = "#eef4fc";
      ctx.strokeStyle = "rgba(128,160,205,0.9)";
      ctx.lineWidth = 1;
      ctx.lineJoin = "round";
      for (const surface of surfaces) {
        const box = surface.el.getBoundingClientRect();
        const rect = surface.shape
          ? {
              left: box.left + surface.shape.left,
              right: box.left + surface.shape.left + surface.shape.width,
              top: box.top + surface.shape.top,
              width: surface.shape.width,
            }
          : box;
        if (rect.width < 60 || rect.top < headerBottom + 8 || rect.top > height)
          continue;
        const pile = pileFor(surface, rect);
        sweep(rect, pile, dt);
        drawPile(rect, pile);
        rects.push({ rect, pile, max: surface.max });
      }

      // Затухание скорости мыши, если она стоит на месте
      if (now - pointer.t > 80) {
        pointer.vx *= 0.8;
        pointer.vy *= 0.8;
      }

      for (const flake of flakes) {
        const prevY = flake.y;
        flake.phase += dt * flake.swing;
        flake.vx *= 0.96;

        // Мышь отталкивает снежинки
        const dx = flake.x - pointer.x;
        const dy = flake.y - pointer.y;
        const dist2 = dx * dx + dy * dy;
        if (pointer.active && dist2 < 90 * 90) {
          const dist = Math.sqrt(dist2) || 1;
          const force = (1 - dist / 90) * 900;
          flake.vx += (dx / dist) * force * dt + pointer.vx * 0.25 * dt;
          flake.y += (dy / dist) * force * dt * 0.25;
        }

        flake.x += (flake.drift + Math.sin(flake.phase) * 18 + flake.vx) * dt;
        flake.y += flake.vy * dt;

        if (flake.y > height + 10 || flake.x < -30 || flake.x > width + 30) {
          resetFlake(flake, false);
          continue;
        }

        // Снежинка садится на кромку блока
        let landed = false;
        for (const { rect, pile, max } of rects) {
          if (flake.x < rect.left || flake.x > rect.right) continue;
          const index = Math.floor((flake.x - rect.left) / CELL);
          const surfaceY = rect.top - (pile[index] || 0);
          if (prevY <= surfaceY && flake.y >= surfaceY) {
            addSnow(pile, index, flake.r * rand(0.5, 1.1), max);
            landed = true;
            break;
          }
        }
        if (landed) {
          resetFlake(flake, false);
          continue;
        }

        const { canvas: img, full } = flake.sprite;
        ctx.drawImage(img, flake.x - full / 2, flake.y - full / 2, full, full);
      }

      // Сметённый снег разлетается и тает
      if (bits.length) {
        ctx.fillStyle = "rgba(255,255,255,0.95)";
        for (let i = bits.length - 1; i >= 0; i--) {
          const bit = bits[i];
          bit.vy += 420 * dt;
          bit.x += bit.vx * dt;
          bit.y += bit.vy * dt;
          bit.life -= dt * 1.4;
          if (bit.life <= 0 || bit.y > height + 10) {
            bits.splice(i, 1);
            continue;
          }
          ctx.globalAlpha = Math.max(0, bit.life);
          ctx.beginPath();
          ctx.arc(bit.x, bit.y, bit.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.strokeStyle = "rgba(140,170,210,0.5)";
          ctx.stroke();
        }
        ctx.globalAlpha = 1;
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

    resize();
    raf = requestAnimationFrame(frame);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerMove, { passive: true });
    window.addEventListener("pointerup", onPointerLeave, { passive: true });
    document.documentElement.addEventListener("pointerleave", onPointerLeave);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerMove);
      window.removeEventListener("pointerup", onPointerLeave);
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
