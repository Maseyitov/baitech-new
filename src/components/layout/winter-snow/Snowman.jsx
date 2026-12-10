"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { angerAt, readSnowman, recordSnowmanFall } from "@/lib/winter/snowman";
import styles from "./Snowman.module.scss";

// Снеговик живёт на кнопках под шапкой главной страницы.
// Сам ходит и прыгает между кнопками; мышкой (пальцем) его можно толкнуть,
// взять и перенести. Если пользователь уронит его с кнопок — он пропадает
// на 10 с, 30 с, затем минуту; после трёх падений возвращается красным и час «остывает».

const H = 50; // рост, px
const W = (H * 80) / 116;
const G = 1900; // ускорение падения, px/с²
const SPAWN_DELAY = 5000;
const BLAME_MS = 5000; // упал в течение 5 с после касания — виноват пользователь
const ABYSS = 230; // насколько ниже кнопок он должен упасть, чтобы пропасть

const rand = (a, b) => a + Math.random() * (b - a);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// Кнопки-площадки в координатах страницы
const readPlatforms = () => {
  const row = document.querySelector("[data-snowman-row]");
  if (!row) return [];
  const sy = window.scrollY;
  const sx = window.scrollX;
  return [...row.children]
    .map((el) => {
      const r = el.getBoundingClientRect();
      if (r.width < 30 || r.height < 10) return null;
      const radius = Math.min(
        parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0,
        r.height / 2,
      );
      return {
        el,
        left: r.left + sx + radius * 0.6,
        right: r.right + sx - radius * 0.6,
        top: r.top + sy - 4, // стоит на сугробе, ноги чуть утопают
        bottom: r.bottom + sy,
      };
    })
    .filter(Boolean);
};

export default function Snowman() {
  // Грузится только в браузере (dynamic без SSR), рисуем прямо в body,
  // чтобы координаты считались от начала страницы
  // Обёртка обрезает всё, что ушло за край экрана (кнопки на телефоне
  // листаются вбок) — иначе у страницы появляется прокрутка вбок
  return createPortal(
    <div className={styles.clipLayer} aria-hidden="true">
      <SnowmanBody />
    </div>,
    document.body,
  );
}

function SnowmanBody() {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;
    const body = root.querySelector("[data-body]");
    const pupils = root.querySelectorAll("[data-pupil]");
    const eyes = root.querySelector("[data-eyes]");
    const armR = root.querySelector("[data-arm-r]");
    const brows = root.querySelector("[data-brows]");
    const smile = root.querySelector("[data-smile]");
    const frown = root.querySelector("[data-frown]");
    const tint = root.querySelector("[data-tint]");

    const s = {
      mode: "hidden", // hidden | build | ground | walk | air | held | gone
      x: 0,
      y: 0,
      vx: 0,
      vy: 0,
      angle: 0, // наклон, градусы
      angVel: 0,
      squash: 1,
      squashVel: 0,
      face: 1, // 1 — смотрит вправо
      plat: -1,
      offset: 0, // x относительно левого края кнопки
      walkTo: 0,
      nextThink: 0,
      lastTouch: 0,
      grabLen: H * 0.85,
      buildUntil: 0,
      blinkAt: 0,
      waveUntil: 0,
      anger: 0,
      lastPuff: 0,
      lastPush: 0,
    };
    const pointer = { x: -1e4, y: -1e4, vx: 0, vy: 0, t: 0, down: false };
    let platforms = [];
    let raf = 0;
    let last = performance.now();
    let spawnTimer = 0;

    const applyMood = () => {
      s.anger = angerAt(readSnowman());
      const t = s.anger;
      // Красный оттенок снега: чем злее, тем краснее
      tint.setAttribute(
        "values",
        `1 0 0 0 0  0 ${(1 - 0.62 * t).toFixed(3)} 0 0 0  0 0 ${(1 - 0.66 * t).toFixed(3)} 0 0  0 0 0 1 0`,
      );
      brows.style.opacity = String(clamp(t * 1.4, 0, 1));
      frown.style.opacity = String(clamp(t * 1.6 - 0.2, 0, 1));
      smile.style.opacity = String(clamp(1 - t * 1.6, 0, 1));
      // Злой не даётся в руки и не толкается
      root.classList.toggle(styles.angry, t > 0.15);
    };

    const show = (visible) => {
      root.style.visibility = visible ? "visible" : "hidden";
    };

    const spawn = () => {
      platforms = readPlatforms();
      if (!platforms.length) return;
      const state = readSnowman();
      if (state.deadUntil > Date.now()) {
        schedule(state.deadUntil - Date.now() + 500);
        return;
      }
      applyMood();
      const p = platforms[0];
      s.plat = 0;
      s.offset = clamp((p.right - p.left) * 0.7, 12, p.right - p.left - 12);
      s.x = p.left + s.offset;
      s.y = p.top;
      s.vx = s.vy = s.angle = s.angVel = 0;
      s.squash = 1;
      s.mode = "build";
      s.buildUntil = performance.now() + 1700;
      root.classList.remove(styles.gone);
      root.classList.add(styles.build);
      show(true);
    };

    const schedule = (ms) => {
      clearTimeout(spawnTimer);
      spawnTimer = window.setTimeout(spawn, ms);
    };

    // Комочки снега, когда он разбивается
    const poof = (x, y) => {
      const layer = document.createElement("div");
      layer.className = styles.poof;
      layer.style.left = `${x}px`;
      layer.style.top = `${y}px`;
      for (let i = 0; i < 14; i++) {
        const bit = document.createElement("i");
        const a = rand(-Math.PI, 0);
        const d = rand(18, 46);
        bit.style.setProperty("--dx", `${Math.cos(a) * d}px`);
        bit.style.setProperty("--dy", `${Math.sin(a) * d * 0.8}px`);
        bit.style.setProperty("--s", rand(0.5, 1.2).toFixed(2));
        layer.appendChild(bit);
      }
      (root.parentElement || document.body).appendChild(layer);
      window.setTimeout(() => layer.remove(), 1100);
    };

    // Пар из-под шапки, когда сердится
    const puff = () => {
      const p = document.createElement("i");
      p.className = styles.steam;
      p.style.left = `${s.x + rand(-6, 6)}px`;
      p.style.top = `${s.y - H - 2}px`;
      (root.parentElement || document.body).appendChild(p);
      window.setTimeout(() => p.remove(), 1400);
    };

    const die = () => {
      const blame = performance.now() - s.lastTouch < BLAME_MS;
      poof(s.x, s.y - H * 0.4);
      s.mode = "gone";
      root.classList.add(styles.gone);
      window.setTimeout(() => show(false), 250);
      if (blame) {
        recordSnowmanFall();
        schedule(readSnowman().deadUntil - Date.now() + 500);
      } else {
        // Сам оступился — не наказываем, просто лепится заново
        schedule(4000);
      }
    };

    const platformUnder = (x, yPrev, y) => {
      for (let i = 0; i < platforms.length; i++) {
        const p = platforms[i];
        if (x >= p.left && x <= p.right && yPrev <= p.top + 1 && y >= p.top)
          return i;
      }
      return -1;
    };

    const land = (i, impact) => {
      const p = platforms[i];
      s.mode = "ground";
      s.plat = i;
      s.offset = s.x - p.left;
      s.y = p.top;
      s.vy = 0;
      s.squashVel = -Math.min(6, impact / 140);
      s.nextThink = performance.now() + rand(900, 2200);
    };

    // Решает, что делать дальше
    const think = (now) => {
      const p = platforms[s.plat];
      if (!p) return;
      const r = Math.random();
      const wide = p.right - p.left;
      if (r < 0.45 && wide > 40) {
        s.walkTo = rand(10, wide - 10);
        s.mode = "walk";
      } else if (r < 0.78 && platforms.length > 1) {
        // Прыжок на соседнюю кнопку
        const dir = Math.random() < 0.5 ? -1 : 1;
        let j = s.plat + dir;
        if (j < 0 || j >= platforms.length) j = s.plat - dir;
        const t = platforms[j];
        if (t && Math.abs(t.top - p.top) < 140) {
          const tx = rand(t.left + 14, t.right - 14);
          const rise = Math.max(0, s.y - t.top) + rand(40, 60);
          const vy0 = -Math.sqrt(2 * G * rise);
          const apexY = s.y - rise;
          const tUp = -vy0 / G;
          const tDown = Math.sqrt((2 * Math.max(4, t.top - apexY)) / G);
          s.vx = (tx - s.x) / (tUp + tDown);
          s.vy = vy0;
          s.face = s.vx >= 0 ? 1 : -1;
          s.squashVel = 3; // оттолкнулся — вытянулся
          s.angVel = s.face * 40;
          s.mode = "air";
        }
      } else if (s.anger < 0.15) {
        s.waveUntil = now + 1400;
      }
      s.nextThink = now + rand(2500, 6000) * (s.anger > 0.15 ? 0.6 : 1);
    };

    const render = (now) => {
      let anchorY = 1; // точка поворота — ноги
      let rot = s.angle;
      let fx = s.x;
      let fy = s.y;
      if (s.mode === "walk") rot += Math.sin(now / 90) * 7;
      if (s.mode === "held") {
        // Висит за точку, где взяли — вокруг неё и качается
        anchorY = (H - s.grabLen) / H;
        fx = pointer.x;
        fy = pointer.y + s.grabLen;
      }
      const angry = s.anger > 0.15;
      const near = Math.hypot(pointer.x - s.x, pointer.y - s.y) < 220;
      if (angry && near && (s.mode === "ground" || s.mode === "walk"))
        s.face = pointer.x > s.x ? -1 : 1; // отворачивается
      const sy = s.squash;
      const sx = 1 / Math.sqrt(Math.max(0.5, sy));
      root.style.transform = `translate3d(${fx - W / 2}px, ${fy - H}px, 0)`;
      body.style.transform = `rotate(${rot.toFixed(2)}deg) scale(${(sx * s.face).toFixed(3)}, ${sy.toFixed(3)})`;
      body.style.transformOrigin = `50% ${anchorY * 100}%`;
      // Глаза следят за курсором (злой — смотрит в сторону)
      const dx = pointer.x - s.x;
      const dy = pointer.y - (s.y - H * 0.8);
      const dist = Math.hypot(dx, dy) || 1;
      const look = dist < 260 ? (angry ? -0.6 : 1) : 0;
      const ex = ((dx / dist) * 1.1 * look * s.face).toFixed(2);
      const ey = ((dy / dist) * 0.9 * look).toFixed(2);
      pupils.forEach((el) => {
        el.setAttribute("transform", `translate(${ex} ${ey})`);
      });
      // Моргание
      if (now > s.blinkAt) s.blinkAt = now + rand(2500, 5500);
      const blinking = s.blinkAt - now < 120;
      eyes.setAttribute(
        "transform",
        blinking ? "translate(0 -71.5) scale(1 0.15) translate(0 71.5)" : "",
      );
      // Машет рукой
      const wave = now < s.waveUntil ? Math.sin(now / 80) * 22 - 18 : 0;
      armR.setAttribute("transform", `rotate(${wave.toFixed(1)} 12 -47)`);
    };

    const step = (now) => {
      raf = requestAnimationFrame(step);
      const dt = Math.min(0.033, (now - last) / 1000);
      last = now;
      if (s.mode === "hidden" || s.mode === "gone") return;
      platforms = readPlatforms();
      if (!platforms.length) return;

      // Упругость: сплющивание и вытягивание
      s.squashVel += (-(s.squash - 1) * 260 - s.squashVel * 14) * dt;
      s.squash = clamp(s.squash + s.squashVel * dt, 0.7, 1.25);

      if (s.mode === "build") {
        const p = platforms[s.plat] || platforms[0];
        s.x = p.left + Math.min(s.offset, p.right - p.left);
        s.y = p.top;
        if (now > s.buildUntil) {
          root.classList.remove(styles.build);
          s.mode = "ground";
          s.nextThink = now + 1500;
        }
      } else if (s.mode === "ground" || s.mode === "walk") {
        const p = platforms[s.plat];
        if (!p) {
          s.mode = "air";
        } else {
          if (s.mode === "walk") {
            const d = s.walkTo - s.offset;
            s.face = d >= 0 ? 1 : -1;
            const speed = s.anger > 0.15 ? 46 : 30;
            s.offset += Math.sign(d) * Math.min(Math.abs(d), speed * dt);
            if (Math.abs(d) < 1) s.mode = "ground";
          }
          // Скольжение после толчка
          if (Math.abs(s.vx) > 1) {
            s.offset += s.vx * dt;
            s.vx *= Math.exp(-5 * dt);
          } else s.vx = 0;
          s.x = p.left + s.offset;
          s.y = p.top;
          // Выпрямляется
          s.angVel += (-s.angle * 90 - s.angVel * 10) * dt;
          s.angle += s.angVel * dt;
          if (s.x < p.left - 4 || s.x > p.right + 4) {
            // Съехал с края
            s.mode = "air";
            s.vy = 0;
          } else if (s.mode === "ground" && now > s.nextThink) think(now);
          // Злой — пыхтит
          if (s.anger > 0.15 && now - s.lastPuff > 1600) {
            s.lastPuff = now;
            puff();
          }
        }
      } else if (s.mode === "air") {
        const prevY = s.y;
        s.vy += G * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.angle += s.angVel * dt;
        s.angVel *= Math.exp(-0.8 * dt);
        if (s.vy > 0) {
          const i = platformUnder(s.x, prevY, s.y);
          if (i >= 0) land(i, s.vy);
        }
        const lowest = Math.max(...platforms.map((p) => p.bottom));
        // Падает по вине пользователя — кувыркается
        if (s.y > lowest && now - s.lastTouch < BLAME_MS)
          s.angVel += (s.angVel >= 0 ? 1 : -1) * 900 * dt;
        if (s.y > lowest + ABYSS) die();
      } else if (s.mode === "held") {
        // Висит за точку, где его взяли, и раскачивается, как маятник
        // Ускорение руки раскачивает его в обратную сторону
        const L = s.grabLen;
        const pv = (pointer.x - s.pivX) / Math.max(dt, 0.001);
        const pa = clamp((pv - s.pivV) / Math.max(dt, 0.001), -30000, 30000);
        s.pivX = pointer.x;
        s.pivV = pv;
        const th = (s.angle * Math.PI) / 180;
        const acc =
          -(G / L) * Math.sin(th) +
          (pa / L) * Math.cos(th) * 0.5 -
          s.angVel * 3;
        s.angVel += acc * dt;
        s.angle = clamp(s.angle + (s.angVel * dt * 180) / Math.PI, -75, 75);
        const t2 = (s.angle * Math.PI) / 180;
        s.x = pointer.x - L * Math.sin(t2);
        s.y = pointer.y + L * Math.cos(t2);
      }

      // Толчок мышью на ходу
      if (
        s.anger <= 0.15 &&
        !pointer.down &&
        (s.mode === "ground" || s.mode === "walk") &&
        now - s.lastPush > 350 &&
        now - pointer.t < 60
      ) {
        const speed = Math.hypot(pointer.vx, pointer.vy);
        const inside =
          Math.abs(pointer.x - s.x) < W * 0.6 &&
          pointer.y > s.y - H &&
          pointer.y < s.y + 2;
        if (inside && speed > 380) {
          s.lastPush = now;
          s.lastTouch = now;
          s.vx = clamp(pointer.vx * 0.55, -650, 650);
          s.angVel = clamp(pointer.vx * 0.12, -260, 260);
          s.face = s.vx >= 0 ? -1 : 1; // оглядывается на обидчика
          if (Math.abs(pointer.vy) > 300 || speed > 900) {
            s.vy = -clamp(speed * 0.25, 120, 420);
            s.mode = "air";
          } else s.mode = "ground";
          s.squashVel = -3;
        }
      }
      render(now);
    };

    // ---------- мышь и палец ----------
    const onMove = (e) => {
      const now = performance.now();
      const x = e.pageX;
      const y = e.pageY;
      const dtp = Math.max(8, now - pointer.t) / 1000;
      if (pointer.t) {
        pointer.vx = pointer.vx * 0.4 + ((x - pointer.x) / dtp) * 0.6;
        pointer.vy = pointer.vy * 0.4 + ((y - pointer.y) / dtp) * 0.6;
      }
      pointer.x = x;
      pointer.y = y;
      pointer.t = now;
    };
    const onDown = (e) => {
      if (s.anger > 0.15) return;
      if (!["ground", "walk", "air"].includes(s.mode)) return;
      e.preventDefault();
      body.setPointerCapture?.(e.pointerId);
      onMove(e);
      pointer.down = true;
      pointer.vx = pointer.vy = 0;
      // Длина «подвеса» — от ног до точки, за которую взяли
      s.grabLen = clamp(s.y - e.pageY, 8, H);
      s.mode = "held";
      s.angVel = 0;
      s.angle = 0;
      s.pivX = pointer.x;
      s.pivV = 0;
      s.lastTouch = performance.now();
      root.classList.add(styles.held);
    };
    const onUp = () => {
      if (!pointer.down) return;
      pointer.down = false;
      root.classList.remove(styles.held);
      if (s.mode !== "held") return;
      // Отпустили — летит с той скоростью, с которой его несли
      s.vx = clamp(pointer.vx, -1400, 1400);
      s.vy = clamp(pointer.vy, -1400, 1400);
      s.angVel = (s.angVel * 180) / Math.PI;
      s.lastTouch = performance.now();
      s.mode = "air";
      // Отпустили прямо над кнопкой (ноги чуть в ней) — ставим на неё
      const i = platforms.findIndex(
        (p) =>
          s.x >= p.left && s.x <= p.right && s.y > p.top && s.y < p.top + 24,
      );
      if (i >= 0) {
        s.y = platforms[i].top - 1;
        s.vy = Math.min(s.vy, 0);
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    body.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    window.addEventListener("pointercancel", onUp);

    // Настроение меняется медленно — проверяем раз в полминуты
    const moodTimer = window.setInterval(() => {
      if (s.mode !== "hidden" && s.mode !== "gone") applyMood();
    }, 30000);
    // Таймер возвращения мог измениться в другой вкладке
    const onStorage = (e) => {
      if (e.key === "winter_snowman" && s.mode === "gone") {
        const left = readSnowman().deadUntil - Date.now();
        schedule(Math.max(500, left + 500));
      }
    };
    window.addEventListener("storage", onStorage);

    show(false);
    schedule(SPAWN_DELAY);
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(spawnTimer);
      clearInterval(moodTimer);
      window.removeEventListener("pointermove", onMove);
      body.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      window.removeEventListener("pointercancel", onUp);
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={styles.root}
      aria-hidden="true"
      data-snow-skip=""
    >
      <div className={styles.body} data-body="">
        <svg width={W} height={H} viewBox="-40 -112 80 116" overflow="visible">
          <defs>
            <filter id="sm-lumpy" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                type="fractalNoise"
                baseFrequency=".09"
                numOctaves="2"
                seed="4"
                result="n"
              />
              <feDisplacementMap
                in="SourceGraphic"
                in2="n"
                scale="3.2"
                xChannelSelector="R"
                yChannelSelector="G"
                result="d"
              />
              <feTurbulence
                type="fractalNoise"
                baseFrequency="1.6"
                numOctaves="2"
                seed="9"
                result="g"
              />
              <feColorMatrix
                in="g"
                type="matrix"
                values="0 0 0 0 .9  0 0 0 0 .93  0 0 0 0 .97  0 0 0 -3 1.6"
                result="spark"
              />
              <feComposite in="spark" in2="d" operator="in" result="s2" />
              <feBlend in="d" in2="s2" mode="multiply" />
            </filter>
            <filter id="sm-tint" colorInterpolationFilters="sRGB">
              <feColorMatrix
                data-tint=""
                type="matrix"
                values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 1 0"
              />
            </filter>
            <radialGradient id="sm-ball" cx="38%" cy="30%" r="78%">
              <stop offset="0" stopColor="#ffffff" />
              <stop offset=".45" stopColor="#f1f5fa" />
              <stop offset=".8" stopColor="#c9d6e6" />
              <stop offset="1" stopColor="#9fb2ca" />
            </radialGradient>
            <radialGradient id="sm-ao" cx="50%" cy="0%" r="70%">
              <stop offset="0" stopColor="#7d90aa" stopOpacity=".55" />
              <stop offset="1" stopColor="#7d90aa" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="sm-carrot" x1="0" x2="1">
              <stop offset="0" stopColor="#e2640f" />
              <stop offset=".6" stopColor="#ff8a2a" />
              <stop offset="1" stopColor="#f7a34e" />
            </linearGradient>
            <linearGradient id="sm-hat" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#e3343a" />
              <stop offset="1" stopColor="#a5161c" />
            </linearGradient>
            <pattern
              id="sm-knit"
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <rect width="4" height="4" fill="#00a651" />
              <path
                d="M0 2 L2 4 L4 2"
                stroke="#008a43"
                strokeWidth="1"
                fill="none"
              />
            </pattern>
            <pattern
              id="sm-knitw"
              width="4"
              height="4"
              patternUnits="userSpaceOnUse"
            >
              <rect width="4" height="4" fill="#f4f6f8" />
              <path
                d="M0 2 L2 4 L4 2"
                stroke="#d3d9e0"
                strokeWidth="1"
                fill="none"
              />
            </pattern>
          </defs>
          <ellipse
            cx="0"
            cy="1"
            rx="25"
            ry="4.5"
            fill="rgba(0,0,0,.3)"
            className={styles.shadow}
          />
          <g filter="url(#sm-tint)">
            <g className={styles.ball1}>
              <ellipse
                cx="0"
                cy="-16"
                rx="20"
                ry="17.5"
                fill="url(#sm-ball)"
                filter="url(#sm-lumpy)"
              />
            </g>
            <g className={styles.ball2}>
              <ellipse cx="0" cy="-33" rx="13" ry="5" fill="url(#sm-ao)" />
              <ellipse
                cx="0"
                cy="-45"
                rx="14.5"
                ry="13.5"
                fill="url(#sm-ball)"
                filter="url(#sm-lumpy)"
              />
              <path
                d="M-12 -48 Q-22 -54 -33 -64 M-25 -57 L-31 -55 M-29 -61 L-30 -69"
                stroke="#5b3d22"
                strokeWidth="2"
                fill="none"
                strokeLinecap="round"
              />
              <g data-arm-r="">
                <path
                  d="M12 -47 Q23 -50 33 -46 M25 -49 L29 -56 M30 -47 L36 -44"
                  stroke="#5b3d22"
                  strokeWidth="2"
                  fill="none"
                  strokeLinecap="round"
                />
              </g>
              <path
                d="M-1 -48 l2 -1 1 2 -2 1z M-1 -40 l2.4 -.6 .6 2 -2.4 1z M-.5 -32 l2 -.8 .8 2 -2 .6z"
                fill="#1a1c20"
              />
            </g>
            <g className={styles.ball3}>
              <ellipse cx="0" cy="-58" rx="9" ry="4" fill="url(#sm-ao)" />
              <ellipse
                cx="0"
                cy="-69"
                rx="11"
                ry="10.5"
                fill="url(#sm-ball)"
                filter="url(#sm-lumpy)"
              />
              <path
                d="M-12.5 -58 Q0 -53 12.5 -58 L12.8 -54 Q0 -48.5 -12.8 -54Z"
                fill="url(#sm-knit)"
              />
              <path d="M6 -55 l2.5 15 l-5 .8 l-1.3 -14z" fill="url(#sm-knit)" />
              <path
                d="M3.6 -40.6 l5 -.8 l.4 2.2 l-5 .8z"
                fill="url(#sm-knitw)"
              />
              <g data-eyes="">
                <circle cx="-3.6" cy="-71.5" r="1.7" fill="#14161a" />
                <circle cx="3.6" cy="-71.5" r="1.7" fill="#14161a" />
                <g data-pupil="">
                  <circle cx="-3.1" cy="-72.1" r=".55" fill="#fff" />
                </g>
                <g data-pupil="">
                  <circle cx="4.1" cy="-72.1" r=".55" fill="#fff" />
                </g>
              </g>
              <path
                data-brows=""
                d="M-7 -76.5 L-1.5 -74 M7 -76.5 L1.5 -74"
                stroke="#2a0d0d"
                strokeWidth="1.6"
                strokeLinecap="round"
                style={{ opacity: 0 }}
              />
              <path
                d="M0 -68.5 L13 -66.2 L0.2 -65.2 Z"
                fill="url(#sm-carrot)"
              />
              <path
                d="M4 -67.6 l.6 1.4 M7.5 -67 l.5 1.1"
                stroke="#c25510"
                strokeWidth=".6"
              />
              <path
                data-smile=""
                d="M-4.5 -63.4 Q0 -60.6 4.5 -63.4"
                stroke="#1a1c20"
                strokeWidth="1.4"
                strokeDasharray="0.1 2.2"
                strokeLinecap="round"
                fill="none"
              />
              <path
                data-frown=""
                d="M-4 -61.6 Q0 -64.2 4 -61.6"
                stroke="#1a1c20"
                strokeWidth="1.4"
                strokeDasharray="0.1 2.1"
                strokeLinecap="round"
                fill="none"
                style={{ opacity: 0 }}
              />
            </g>
            <g className={styles.hat}>
              <path
                d="M-10.5 -76 Q-9 -90 1 -91 Q10 -90 10.5 -76Z"
                fill="url(#sm-hat)"
              />
              <path
                d="M-11.5 -77.5 Q0 -80 11.5 -77.5 L11.5 -74 Q0 -76.5 -11.5 -74Z"
                fill="url(#sm-knitw)"
              />
              <circle cx="1" cy="-92" r="3.6" fill="#f5f7fa" />
            </g>
          </g>
        </svg>
      </div>
    </div>
  );
}
