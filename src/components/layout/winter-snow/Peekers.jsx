"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "./Peekers.module.scss";

// Гринч и Олаф выглядывают из-за блоков сайта, которые сейчас видны на экране.
// Тело спрятано за блоком, руками держатся за край. Каждый сам по себе:
// раз в 10–20 секунд; могут показаться и одновременно. Если навести на них
// мышку (или коснуться пальцем) — прячутся и выглядывают из-за другого блока.

const DIR = "/images/winter-peek";

// Размеры картинок и где у них что (в пикселях картинки)
const CAST = {
  grinch: {
    w: 217,
    h: 460,
    faces: {
      smirk: `${DIR}/grinch-peek.webp`,
      laugh: `${DIR}/grinch-laugh.webp`,
      grumpy: `${DIR}/grinch-grumpy.webp`,
    },
    rest: "smirk",
    scared: "grumpy",
    seen: 0.64, // над краем видны шапка и голова
    center: 0.52, // середина головы по ширине картинки
    sideIn: 0, // какая часть ширины картинки уходит за боковой край блока
    hand: { src: `${DIR}/grinch-hand.webp`, w: 92, h: 100, size: 0.3 },
  },
  olaf: {
    w: 420,
    h: 460,
    faces: { base: `${DIR}/olaf-base.webp`, wow: `${DIR}/olaf-wow.webp` },
    rest: "base",
    scared: "wow",
    seen: 0.62,
    center: 0.55,
    sideIn: 0.42, // Олаф стоит посередине широкой картинки
    eyes: [
      [215, 178],
      [256, 188],
    ],
    lids: [
      [211, 177, 24, 22],
      [256, 184, 22, 22],
    ],
    hand: { src: `${DIR}/olaf-hand.webp`, w: 73, h: 187, size: 0.22 },
  },
};

const rand = (a, b) => a + Math.random() * (b - a);
const pick = (list) => list[Math.floor(Math.random() * list.length)];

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

// Блок подходит, если над ним (или сбоку) пусто — там фон его родителя
const isFree = (block, x, y) => {
  if (x < 2 || y < 2 || x > window.innerWidth - 2 || y > window.innerHeight - 2)
    return false;
  const el = document.elementFromPoint(x, y);
  return !!el && el !== block && el.contains(block);
};

const BLOCK_TAGS = "div, a, button, section, article, li, img";
const SKIP =
  "header, footer, [role='dialog'], [aria-modal='true'], [data-snow-skip]";

// Видимые блоки, за которыми можно спрятаться
const findSpots = (height, sideWidth) => {
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const spots = [];
  for (const el of document.body.querySelectorAll(BLOCK_TAGS)) {
    const r = el.getBoundingClientRect();
    if (r.width < 110 || r.width > 900 || r.height < 40 || r.height > 720)
      continue;
    if (r.left < 0 || r.right > vw || r.bottom < 0 || r.top > vh) continue;
    if (el.closest(SKIP)) continue;
    const cs = getComputedStyle(el);
    if ((parseFloat(cs.borderTopLeftRadius) || 0) < 6) continue;
    if (cs.visibility === "hidden" || Number(cs.opacity) < 0.9) continue;
    // Сверху: голова над верхним краем
    if (r.top > vh * 0.14 + height && r.top < vh - 50) {
      const xs = [0.3, 0.5, 0.7].map((f) => r.left + r.width * f);
      if (
        xs.every(
          (x) =>
            isFree(el, x, r.top - 10) && isFree(el, x, r.top - height * 0.55),
        )
      )
        spots.push({ el, side: "top" });
    }
    // Сбоку: из-за правого или левого края
    if (sideWidth && r.height >= 44 && r.top > vh * 0.1 && r.bottom < vh - 10) {
      const y1 = r.top + r.height * 0.5;
      const y2 = r.top + 4;
      const reach = height * 0.45;
      // окно сбоку не должно выходить за экран (иначе появится прокрутка вбок)
      const fitsRight = r.right + sideWidth + 4 < vw;
      const fitsLeft = r.left - sideWidth - 4 > 0;
      if (
        fitsRight &&
        isFree(el, r.right + 10, y1) &&
        isFree(el, r.right + reach, y2)
      )
        spots.push({ el, side: "right" });
      if (
        fitsLeft &&
        isFree(el, r.left - 10, y1) &&
        isFree(el, r.left - reach, y2)
      )
        spots.push({ el, side: "left" });
    }
  }
  return spots;
};

const pageRect = (el) => {
  const r = el.getBoundingClientRect();
  return {
    left: r.left + window.scrollX,
    top: r.top + window.scrollY,
    right: r.right + window.scrollX,
    bottom: r.bottom + window.scrollY,
    width: r.width,
    height: r.height,
  };
};

// Грузится только в браузере (dynamic без SSR); рисуем прямо в body,
// чтобы координаты считались от начала страницы
export default function Peekers() {
  return createPortal(<PeekersLayer />, document.body);
}

function PeekersLayer() {
  const rootRef = useRef(null);

  useEffect(() => {
    const host = rootRef.current;
    if (!host) return undefined;
    let alive = true;
    const timers = new Set();
    const busy = new Map(); // кто за каким блоком
    const pointer = { x: -1e4, y: -1e4 }; // в координатах страницы
    const actors = {};

    const sleep = (ms) =>
      new Promise((resolve) => {
        const id = window.setTimeout(() => {
          timers.delete(id);
          resolve();
        }, ms);
        timers.add(id);
      });

    const make = (tag, cls, parent = host) => {
      const el = document.createElement(tag);
      if (cls) el.className = cls;
      parent.appendChild(el);
      return el;
    };

    // Собираем персонажей один раз
    Object.entries(CAST).forEach(([name, c]) => {
      const clip = make("div", styles.clip);
      const actor = make("div", styles.actor, clip);
      const faces = {};
      Object.entries(c.faces).forEach(([k, src]) => {
        const img = make("img", styles.face, actor);
        img.alt = "";
        img.draggable = false;
        img.decoding = "async";
        img.dataset.src = src;
        faces[k] = img;
      });
      const shade = make("div", styles.shade, actor);
      let eyes = null;
      if (c.eyes) {
        // Зрачки и веки Олафа — поверх картинки, в её координатах
        const ns = "http://www.w3.org/2000/svg";
        const svg = document.createElementNS(ns, "svg");
        svg.setAttribute("viewBox", `0 0 ${c.w} ${c.h}`);
        svg.setAttribute("class", styles.eyes);
        const pupils = c.eyes.map(([x, y]) => {
          const g = document.createElementNS(ns, "g");
          g.innerHTML = `<circle cx="${x}" cy="${y}" r="11" fill="#101216"/><circle cx="${x + 3.5}" cy="${y - 4}" r="3.2" fill="#fff"/><circle cx="${x - 3}" cy="${y + 3.5}" r="1.4" fill="#fff" opacity=".7"/>`;
          svg.appendChild(g);
          return g;
        });
        const lids = c.lids.map(([x, y, rx, ry], i) => {
          const clipEl = document.createElementNS(ns, "clipPath");
          clipEl.id = `peek-lid-${i}`;
          clipEl.innerHTML = `<ellipse cx="${x}" cy="${y}" rx="${rx + 1}" ry="${ry + 1}"/>`;
          svg.appendChild(clipEl);
          const g = document.createElementNS(ns, "g");
          g.setAttribute("clip-path", `url(#peek-lid-${i})`);
          g.innerHTML = `<rect x="${x - rx - 2}" y="${y - ry - 2}" width="${2 * rx + 4}" height="${2 * ry + 4}" fill="url(#peek-lid-g)"/><path d="M${x - rx + 4} ${y + ry - 6} Q${x} ${y + ry + 2} ${x + rx - 4} ${y + ry - 6}" stroke="#2d323e" stroke-width="3" fill="none" stroke-linecap="round"/>`;
          g.style.transformOrigin = `${x}px ${y - ry}px`;
          g.style.transform = "scaleY(0)";
          svg.appendChild(g);
          return g;
        });
        const defs = document.createElementNS(ns, "defs");
        defs.innerHTML = `<linearGradient id="peek-lid-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8edf4"/><stop offset="1" stop-color="#bcc8d8"/></linearGradient>`;
        svg.prepend(defs);
        actor.appendChild(svg);
        eyes = { svg, pupils, lids };
      }
      const hands = [0, 1].map(() => {
        const img = make("img", styles.hand);
        img.alt = "";
        img.draggable = false;
        img.dataset.src = c.hand.src;
        return img;
      });
      const bubble = make("div", styles.bubble);
      actors[name] = { c, clip, actor, faces, shade, eyes, hands, bubble };
    });

    const loadImages = (a) =>
      Promise.all(
        [...Object.values(a.faces), ...a.hands].map((img) => {
          if (!img.src) img.src = img.dataset.src;
          return img.decode().catch(() => {});
        }),
      );

    const setFace = (a, key) => {
      Object.entries(a.faces).forEach(([k, img]) => {
        img.classList.toggle(styles.faceOn, k === key);
      });
      a.shade.style.maskImage =
        a.shade.style.webkitMaskImage = `url(${a.faces[key].dataset.src})`;
      if (a.eyes) a.eyes.svg.style.opacity = key === a.c.rest ? "1" : "0";
    };

    // Снежинки, которые сыплются с края блока
    const flakes = (x, y, n = 6, spread = 30) => {
      for (let i = 0; i < n; i++) {
        const f = make("i", styles.flake, host);
        f.style.left = `${x + rand(-spread, spread)}px`;
        f.style.top = `${y + rand(-4, 2)}px`;
        f.style.setProperty("--dx", `${rand(-10, 10)}px`);
        f.style.setProperty("--dy", `${rand(26, 56)}px`);
        f.style.setProperty("--s", rand(0.5, 1.1).toFixed(2));
        window.setTimeout(() => f.remove(), 1000);
      }
    };

    const appear = async (name, avoid) => {
      const a = actors[name];
      const { c } = a;
      const small = window.innerWidth < 640;
      const H = small ? 58 : 76;
      const W = (H * c.w) / c.h;
      const sideW = W * (1 - c.sideIn) + 10;
      const spots = findSpots(H, sideW).filter(
        (s) =>
          s.el !== avoid &&
          ![...busy.values()].some(
            (b) => b === s.el || b.contains(s.el) || s.el.contains(b),
          ),
      );
      if (!spots.length) return null;
      const spot = pick(spots);
      await loadImages(a);
      if (!alive || !spot.el.isConnected) return null;
      busy.set(name, spot.el);

      const { clip, actor, hands, bubble } = a;
      const side = spot.side;
      const r0 = pageRect(spot.el);
      const seenH = H * c.seen;
      // Место по краю блока
      const along = side === "top" ? rand(0.18, 0.82) : 0;
      const mirror = side === "left";
      actor.style.width = `${W}px`;
      actor.style.height = `${H}px`;
      clip.classList.toggle(styles.clipSide, side !== "top");
      clip.classList.toggle(styles.mirror, mirror);
      a.shade.className = `${styles.shade} ${side === "top" ? styles.shadeTop : styles.shadeSide}`;

      const layout = () => {
        const r = pageRect(spot.el);
        if (side === "top") {
          const cx = r.left + 6 + (r.width - 12) * along;
          clip.style.left = `${r.left + 4}px`;
          clip.style.width = `${r.width - 8}px`;
          clip.style.top = `${r.top - H - 8}px`;
          clip.style.height = `${H + 8}px`;
          actor.style.left = `${cx - (r.left + 4) - W * c.center}px`;
          actor.style.top = `${H + 8 - seenH}px`;
          const hw = H * c.hand.size;
          const hh = (hw * c.hand.h) / c.hand.w;
          hands.forEach((h, i) => {
            const dir = i ? 1 : -1;
            const isOlaf = !!c.eyes;
            if (isOlaf && i === 0) {
              h.style.display = "none";
              return;
            }
            h.style.display = "";
            h.style.width = `${hw}px`;
            h.style.height = `${hh}px`;
            const off = isOlaf ? H * 0.4 : H * 0.36;
            h.style.left = `${cx + dir * off - hw / 2}px`;
            h.style.top = `${r.top - hh * (isOlaf ? 0.45 : 0.32)}px`;
            h.style.setProperty("--rot", isOlaf ? "-58deg" : `${dir * 165}deg`);
            h.style.setProperty("--flip", isOlaf || dir > 0 ? "-1" : "1");
          });
        } else {
          const edge = side === "right" ? r.right : r.left;
          const top = r.top - H * 0.42;
          const height = r.bottom - top;
          clip.style.top = `${top}px`;
          clip.style.height = `${height}px`;
          clip.style.width = `${sideW}px`;
          clip.style.left = `${side === "right" ? edge : edge - sideW}px`;
          const tuck = `${-2 - W * c.sideIn}px`;
          actor.style.left = mirror ? "auto" : tuck;
          actor.style.right = mirror ? tuck : "auto";
          actor.style.top = `${Math.min(height - seenH, H * 0.28)}px`;
          const hw = H * c.hand.size * 0.9;
          const hh = (hw * c.hand.h) / c.hand.w;
          hands.forEach((h, i) => {
            h.style.display = i || c.eyes ? "none" : "";
            h.style.width = `${hw}px`;
            h.style.height = `${hh}px`;
            h.style.left = `${side === "right" ? edge - hw * 0.62 : edge - hw * 0.38}px`;
            h.style.top = `${r.top + Math.min(r.height * 0.45, H * 0.5)}px`;
            h.style.setProperty("--rot", side === "right" ? "-82deg" : "82deg");
            h.style.setProperty("--flip", side === "right" ? "1" : "-1");
          });
        }
        return r;
      };
      layout();
      setFace(a, c.rest);
      clip.style.visibility = "visible";

      // Выезжает
      const hidden =
        side === "top"
          ? `translateY(${seenH + 6}px)`
          : `translateX(${mirror ? "" : "-"}${W + 4}px)`;
      const lean = side === "top" ? 0 : c.eyes ? 16 : 0; // Олаф высовывается с наклоном
      const base = (dx = 0, dy = 0, rot = 0) =>
        side === "top"
          ? `translate(${dx}px, ${dy}px) rotate(${rot}deg)`
          : `translate(${mirror ? -dx : dx}px, ${dy}px) rotate(${(mirror ? -1 : 1) * (lean + rot)}deg)`;
      actor.style.transformOrigin =
        side === "top"
          ? "50% 100%"
          : `${(mirror ? 1 - c.sideIn : c.sideIn) * 100}% 70%`;
      const rise = actor.animate(
        [
          { transform: `${hidden} rotate(${lean}deg)` },
          { transform: base(0, -3, 0), offset: 0.75 },
          { transform: base() },
        ],
        { duration: 650, easing: "cubic-bezier(.2,.8,.3,1)" },
      );
      window.setTimeout(() => {
        hands.forEach((h) => h.classList.add(styles.handOn));
        const r = pageRect(spot.el);
        if (side === "top")
          flakes(r.left + 6 + (r.width - 12) * along, r.top, 6, H * 0.4);
      }, 260);
      await rise.finished.catch(() => {});

      // Живёт: смотрит, моргает, смеётся; мышка рядом — прячется
      let scared = false;
      const t0 = performance.now();
      const hold = rand(3600, 5200);
      const laughAt = c.eyes ? Infinity : rand(700, 1900);
      let laughing = 0;
      let laughDone = false;
      let nextBlink = t0 + rand(600, 1600);
      let blinkStart = 0;
      let tilt = 0;
      let raf = 0;
      await new Promise((resolve) => {
        const tick = (now) => {
          if (!alive || !spot.el.isConnected) return resolve();
          const r = layout();
          const box = actor.getBoundingClientRect();
          const ax = box.left + window.scrollX + box.width * c.center;
          const ay = box.top + window.scrollY + box.height * 0.32;
          const dx = pointer.x - ax;
          const dy = pointer.y - ay;
          const dist = Math.hypot(dx, dy);
          const moved =
            Math.abs(r.top - r0.top) > 60 || Math.abs(r.left - r0.left) > 60;
          if (moved) return resolve();
          if (!scared && dist < Math.max(55, H * 0.75)) {
            scared = true;
            setFace(a, c.scared);
            actor
              .animate(
                [
                  { transform: base(0, 0, 0) },
                  { transform: base(0, c.eyes ? -7 : -2, 0), offset: 0.4 },
                  { transform: base(0, 0, 0) },
                ],
                { duration: c.eyes ? 420 : 300, easing: "ease-out" },
              )
              .finished.then(resolve, resolve);
            return;
          }
          if (scared) return;
          const age = now - t0;
          // Гринч наклоняет голову к курсору, Олаф смотрит глазами
          const want = dist < 500 ? Math.max(-7, Math.min(7, dx / 30)) : 0;
          tilt += (want - tilt) * 0.08;
          let jx = 0;
          let jy = 0;
          if (!c.eyes && age > laughAt && !laughing) {
            laughing = now;
            setFace(a, "laugh");
            bubble.textContent = pick(["хе-хе-хе!", "хи-хи!", "ха-ха!"]);
            bubble.style.left = `${ax + (side === "left" ? -60 : 14)}px`;
            bubble.style.top = `${ay - H * 0.62}px`;
            bubble.classList.add(styles.bubbleOn);
          }
          if (laughing && now - laughing < 1500) {
            const k = now / 38;
            jx = Math.sin(k) * 1.1;
            jy = Math.abs(Math.cos(k * 1.3)) * -1.6;
          } else if (laughing && !laughDone) {
            laughDone = true;
            setFace(a, c.rest);
            bubble.classList.remove(styles.bubbleOn);
          }
          actor.style.transform = base(jx, jy, c.eyes ? tilt * 0.4 : tilt);
          if (a.eyes) {
            const len = Math.max(1, dist);
            const ox = (dx / len) * Math.min(6, dist / 25);
            const oy = (dy / len) * Math.min(5, dist / 25);
            a.eyes.pupils.forEach((p) =>
              p.setAttribute(
                "transform",
                `translate(${(mirror ? -ox : ox).toFixed(1)} ${oy.toFixed(1)})`,
              ),
            );
            if (!blinkStart && now > nextBlink) blinkStart = now;
            if (blinkStart) {
              const t = (now - blinkStart) / 170;
              const v = t < 0.5 ? t * 2 : Math.max(0, 2 - t * 2);
              a.eyes.lids.forEach((l) => (l.style.transform = `scaleY(${v})`));
              if (t >= 1) {
                blinkStart = 0;
                nextBlink = now + rand(1400, 3200);
              }
            }
          }
          if (age > hold) return resolve();
          raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      });
      cancelAnimationFrame(raf);
      bubble.classList.remove(styles.bubbleOn);

      // Прячется
      hands.forEach((h) => h.classList.remove(styles.handOn));
      const out = actor.animate(
        [
          { transform: actor.style.transform || base() },
          { transform: `${hidden} rotate(${lean}deg)` },
        ],
        {
          duration: scared ? 260 : 450,
          easing: "cubic-bezier(.5,0,.8,.4)",
          fill: "forwards",
        },
      );
      if (spot.el.isConnected) {
        const r = pageRect(spot.el);
        if (side === "top")
          flakes(
            r.left + 6 + (r.width - 12) * along,
            r.top,
            scared ? 8 : 5,
            H * 0.35,
          );
      }
      await out.finished.catch(() => {});
      out.cancel();
      clip.style.visibility = "hidden";
      actor.style.transform = "";
      if (a.eyes) a.eyes.lids.forEach((l) => (l.style.transform = "scaleY(0)"));
      busy.delete(name);
      return { scared, el: spot.el };
    };

    const loop = async (name) => {
      let wait = rand(10000, 20000);
      let avoid = null;
      while (alive) {
        await sleep(wait);
        await whenVisible();
        if (!alive) return;
        const res = await appear(name, avoid).catch(() => null);
        // Спугнули — скоро выглянет из-за другого блока
        if (res?.scared) {
          wait = rand(1200, 2600);
          avoid = res.el;
        } else {
          wait = res ? rand(10000, 20000) : rand(3000, 6000);
          avoid = res?.el || null;
        }
      }
    };

    const onMove = (e) => {
      pointer.x = e.pageX;
      pointer.y = e.pageY;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    Object.keys(CAST).forEach(loop);

    return () => {
      alive = false;
      timers.forEach((id) => clearTimeout(id));
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      host.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={rootRef}
      className={styles.layer}
      aria-hidden="true"
      data-snow-skip=""
    />
  );
}
