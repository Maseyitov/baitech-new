"use client";
import { useEffect, useRef } from "react";
import styles from "./Peekers.module.scss";

// Гринч и Олаф иногда выглядывают из-за края экрана — там, где сейчас
// смотрит пользователь. Каждый сам по себе: раз в 10–20 секунд, в случайном
// месте; могут показаться и одновременно, но друг на друга не налезают.

const DIR = "/images/winter-peek";
const CAST = {
  grinch: [
    // Из-за левого/правого края, тело уходит за край
    {
      src: `${DIR}/grinch-peek.webp`,
      w: 217,
      h: 460,
      from: "side",
      show: 0.92,
    },
    // Поднимается снизу и машет руками
    {
      src: `${DIR}/grinch-wave.webp`,
      w: 279,
      h: 460,
      from: "bottom",
      show: 0.62,
    },
  ],
  olaf: [
    { src: `${DIR}/olaf.webp`, w: 233, h: 460, from: "bottom", show: 0.72 },
  ],
};

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

// Ждёт, пока вкладка снова станет видимой
const whenVisible = () =>
  document.hidden
    ? new Promise((resolve) => {
        const on = () => {
          if (document.hidden) return;
          document.removeEventListener("visibilitychange", on);
          resolve();
        };
        document.addEventListener("visibilitychange", on);
      })
    : Promise.resolve();

export default function Peekers() {
  const refs = useRef({});
  const rootRef = useRef(null);

  useEffect(() => {
    let alive = true;
    const timers = new Set();
    const anims = new Set();
    const busy = new Map(); // кто где сейчас стоит

    const sleep = (ms) =>
      new Promise((resolve) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          resolve();
        }, ms);
        timers.add(id);
      });

    // Не прятаться за плавающими кнопками (WhatsApp, калькулятор и т.п.)
    const layer = rootRef.current;
    const coveredByFixed = ([x0, y0, x1, y1]) => {
      const points = [];
      for (const fx of [0.2, 0.5, 0.8])
        for (const fy of [0.15, 0.6]) {
          points.push([x0 + (x1 - x0) * fx, y0 + (y1 - y0) * fy]);
        }
      return points.some(([x, y]) =>
        document.elementsFromPoint(x, y).some((el) => {
          if (layer?.contains(el) || el.tagName === "CANVAS") return false;
          for (let n = el; n && n !== document.body; n = n.parentElement) {
            if (getComputedStyle(n).position === "fixed") return true;
          }
          return false;
        }),
      );
    };

    // Место на краю экрана, не занятое другим персонажем
    const place = (name, pose, height) => {
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const width = (height * pose.w) / pose.h;
      const seen = pose.show;
      for (let i = 0; i < 8; i++) {
        let spot;
        if (pose.from === "side") {
          const side = Math.random() < 0.5 ? "left" : "right";
          const top = rand(vh * 0.18, Math.max(vh * 0.2, vh - height - 20));
          const x0 = side === "left" ? 0 : vw - width * seen;
          spot = {
            side,
            top,
            rect: [x0, top, x0 + width * seen, top + height],
          };
        } else {
          const left = rand(vw * 0.04, Math.max(vw * 0.05, vw * 0.96 - width));
          spot = {
            side: "bottom",
            left,
            rect: [left, vh - height * seen, left + width, vh],
          };
        }
        const [ax0, ay0, ax1, ay1] = spot.rect;
        const clash = [...busy].some(
          ([
            other,
            {
              rect: [bx0, by0, bx1, by1],
            },
          ]) =>
            other !== name &&
            ax0 < bx1 + 24 &&
            bx0 < ax1 + 24 &&
            ay0 < by1 + 24 &&
            by0 < ay1 + 24,
        );
        if (!clash && !coveredByFixed(spot.rect)) return spot;
      }
      return null;
    };

    const peek = async (name) => {
      const box = refs.current[name];
      const img = box?.firstChild;
      if (!box || !img) return;
      const pose = pick(CAST[name]);
      const vw = document.documentElement.clientWidth;
      const vh = window.innerHeight;
      const height = Math.round(
        vw < 640
          ? Math.min(150, Math.max(110, vh * 0.18))
          : Math.min(230, Math.max(150, vh * 0.26)),
      );
      const spot = place(name, pose, height);
      if (!spot) return;

      if (img.getAttribute("src") !== pose.src) {
        img.src = pose.src;
        try {
          await img.decode();
        } catch {
          return;
        }
      }
      if (!alive) return;
      busy.set(name, spot);

      const width = (height * pose.w) / pose.h;
      box.style.width = `${width}px`;
      box.style.height = `${height}px`;
      box.style.left = box.style.right = box.style.top = box.style.bottom = "";
      if (spot.side === "bottom") {
        box.style.left = `${spot.left}px`;
        box.style.bottom = "0px";
      } else {
        box.style.top = `${spot.top}px`;
        box.style[spot.side] = "0px";
      }
      // Справа — отражаем, чтобы смотрел внутрь экрана
      img.style.transform = spot.side === "right" ? "scaleX(-1)" : "";
      box.style.visibility = "visible";

      const hide = 1 - pose.show; // какая часть остаётся за краем
      const tilt = rand(3, 7) * (Math.random() < 0.5 ? -1 : 1);
      const hold = rand(2200, 3400);
      const total = 700 + hold + 600;
      const inEnd = 700 / total;
      const outStart = (700 + hold) / total;
      let frames;
      if (spot.side === "bottom") {
        const y = (p) => `translateY(${p * 100}%)`;
        frames = [
          { transform: `${y(1)} rotate(0deg)`, offset: 0 },
          {
            transform: `${y(hide - 0.04)} rotate(${tilt}deg)`,
            offset: inEnd * 0.8,
            easing: "ease-out",
          },
          { transform: `${y(hide)} rotate(${tilt * 0.6}deg)`, offset: inEnd },
          {
            transform: `${y(hide + 0.03)} rotate(${-tilt * 0.4}deg)`,
            offset: (inEnd + outStart) / 2,
          },
          {
            transform: `${y(hide)} rotate(${tilt * 0.6}deg)`,
            offset: outStart,
            easing: "ease-in",
          },
          { transform: `${y(1)} rotate(0deg)`, offset: 1 },
        ];
        box.style.transformOrigin = "50% 100%";
      } else {
        const sign = spot.side === "left" ? -1 : 1;
        const x = (p) => `translateX(${sign * p * 100}%)`;
        const r = (d) => `rotate(${-sign * d}deg)`;
        frames = [
          { transform: `${x(1)} ${r(0)}`, offset: 0 },
          {
            transform: `${x(hide - 0.05)} ${r(tilt)}`,
            offset: inEnd * 0.8,
            easing: "ease-out",
          },
          { transform: `${x(hide)} ${r(tilt * 0.5)}`, offset: inEnd },
          {
            transform: `${x(hide + 0.04)} ${r(tilt * 0.9)}`,
            offset: (inEnd + outStart) / 2,
          },
          {
            transform: `${x(hide)} ${r(tilt * 0.5)}`,
            offset: outStart,
            easing: "ease-in",
          },
          { transform: `${x(1)} ${r(0)}`, offset: 1 },
        ];
        box.style.transformOrigin =
          spot.side === "left" ? "0% 100%" : "100% 100%";
      }

      const anim = box.animate(frames, { duration: total, fill: "both" });
      anims.add(anim);
      try {
        await anim.finished;
      } catch {
        // отменили при уходе со страницы
      }
      anims.delete(anim);
      busy.delete(name);
      if (alive) box.style.visibility = "hidden";
    };

    const loop = async (name) => {
      while (alive) {
        await sleep(rand(10000, 20000));
        await whenVisible();
        if (!alive) return;
        await peek(name);
      }
    };

    Object.keys(CAST).forEach(loop);

    return () => {
      alive = false;
      timers.forEach((id) => clearTimeout(id));
      anims.forEach((a) => a.cancel());
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={styles.layer}
      aria-hidden="true"
      data-snow-skip=""
    >
      {Object.keys(CAST).map((name) => (
        <div
          key={name}
          className={styles.peeker}
          ref={(el) => {
            refs.current[name] = el;
          }}
        >
          <img alt="" draggable="false" decoding="async" />
        </div>
      ))}
    </div>
  );
}
