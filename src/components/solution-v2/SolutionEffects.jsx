"use client";
// Анимации из ZIP (js/app.js + js/sub.js), перенесённые в React.
// Запускаются после загрузки страницы и полностью снимаются при переходе на другую.
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useTranslation } from "react-i18next";

const NS = "http://www.w3.org/2000/svg";

export default function SolutionEffects() {
  const pathname = usePathname();
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  useEffect(() => {
    const root = document.getElementById("bts-root");
    if (!root) return;
    const d = document;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const $ = (s, c = root) => c.querySelector(s);
    const $$ = (s, c = root) => [...c.querySelectorAll(s)];

    const offs = []; // функции очистки
    const on = (el, ev, fn, o) => {
      el.addEventListener(ev, fn, o);
      offs.push(() => el.removeEventListener(ev, fn, o));
    };
    const timers = new Set();
    const rafs = new Set();
    const raf = (fn) => {
      const id = requestAnimationFrame((t) => {
        rafs.delete(id);
        fn(t);
      });
      rafs.add(id);
    };
    let alive = true;

    root.classList.add("js");

    /* ===== первый экран главной: смена фото по направлениям ===== */
    const slides = $$(".hero__slide"),
      tabs = $$(".htab"),
      DUR = 6000;
    let cur = 0,
      timer;
    const show = (i) => {
      cur = (i + slides.length) % slides.length;
      slides.forEach((s, k) => s.classList.toggle("is-on", k === cur));
      tabs.forEach((t, k) => {
        t.classList.remove("is-on");
        void t.offsetWidth;
        t.classList.toggle("is-on", k === cur);
        t.setAttribute("aria-selected", k === cur);
      });
      clearTimeout(timer);
      timers.delete(timer);
      if (!reduce) {
        timer = setTimeout(() => show(cur + 1), DUR);
        timers.add(timer);
      }
    };
    tabs.forEach((t, k) => {
      t.style.setProperty("--dur", DUR + "ms");
      on(t, "mouseenter", () => k !== cur && show(k));
      on(t, "click", () => {
        show(k);
        const g = t.dataset.go && d.querySelector(t.dataset.go);
        g?.scrollIntoView({ behavior: reduce ? "auto" : "smooth" });
      });
    });
    if (slides.length) show(0);

    /* ===== появление при прокрутке ===== */
    const io = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const sibs = [...e.target.parentElement.children].filter(
            (x) => x.classList.contains("rv") && !x.classList.contains("is-in"),
          );
          e.target.style.setProperty(
            "--d",
            Math.max(0, sibs.indexOf(e.target)) * 0.08 + "s",
          );
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    $$(".rv").forEach((el) => io.observe(el));
    offs.push(() => io.disconnect());

    /* ===== счётчики ===== */
    const cio = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          cio.unobserve(e.target);
          const to = +e.target.dataset.count,
            t0 = performance.now(),
            T = 1400;
          if (reduce) return;
          const tick = (t) => {
            if (!alive) return;
            const p = Math.min(1, (t - t0) / T);
            e.target.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
            if (p < 1) raf(tick);
          };
          raf(tick);
        }),
      { threshold: 0.6 },
    );
    $$("[data-count]").forEach((el) => cio.observe(el));
    offs.push(() => cio.disconnect());

    /* ===== подсветка карточек за курсором ===== */
    $$(".subs a").forEach((a) =>
      on(a, "pointermove", (e) => {
        const r = a.getBoundingClientRect();
        a.style.setProperty("--mx", e.clientX - r.left + "px");
        a.style.setProperty("--my", e.clientY - r.top + "px");
      }),
    );

    /* ===== видео: играет только когда видно ===== */
    $$(".screen video, video").forEach((vid) => {
      vid.muted = true;
      const vio = new IntersectionObserver(
        ([e]) => {
          if (e.isIntersecting && !reduce) vid.play().catch(() => {});
          else vid.pause();
        },
        { threshold: 0.25 },
      );
      vio.observe(vid);
      offs.push(() => vio.disconnect());
    });

    /* ===== схема на главной: провода между узлами ===== */
    const map = $("#map"),
      msvg = $(".map__wires");
    const mlinks = [
      ["cam", "net"],
      ["acs", "net"],
      ["talk", "net"],
      ["spk", "net"],
      ["ups", "net"],
      ["net", "center"],
      ["net", "srv"],
    ];
    const box = (el) => {
      let x = 0,
        y = 0,
        n = el;
      while (n && n !== map) {
        x += n.offsetLeft;
        y += n.offsetTop;
        n = n.offsetParent;
      }
      return {
        l: x,
        t: y,
        r: x + el.offsetWidth,
        b: y + el.offsetHeight,
        cx: x + el.offsetWidth / 2,
        cy: y + el.offsetHeight / 2,
      };
    };
    const wire = () => {
      if (!map || !msvg || !alive) return;
      msvg.innerHTML = "";
      mlinks.forEach(([a, b], i) => {
        const ea = $(`[data-id="${a}"]`, map),
          eb = $(`[data-id="${b}"]`, map);
        if (!ea || !eb) return;
        const A = box(ea),
          B = box(eb);
        let p;
        if (B.l >= A.r) {
          const m = (A.r + B.l) / 2;
          p = `M${A.r},${A.cy} C${m},${A.cy} ${m},${B.cy} ${B.l},${B.cy}`;
        } else if (A.l >= B.r) {
          const m = (B.r + A.l) / 2;
          p = `M${A.l},${A.cy} C${m},${A.cy} ${m},${B.cy} ${B.r},${B.cy}`;
        } else if (A.t >= B.b) {
          const m = (B.b + A.t) / 2;
          p = `M${A.cx},${A.t} C${A.cx},${m} ${B.cx},${m} ${B.cx},${B.b}`;
        } else {
          const m = (A.b + B.t) / 2;
          p = `M${A.cx},${A.b} C${A.cx},${m} ${B.cx},${m} ${B.cx},${B.t}`;
        }
        ["wire", "flow"].forEach((c) => {
          const e = d.createElementNS(NS, "path");
          e.setAttribute("d", p);
          e.setAttribute("class", c);
          msvg.appendChild(e);
        });
        if (!reduce) {
          const dot = d.createElementNS(NS, "circle");
          dot.setAttribute("r", 3.5);
          const mo = d.createElementNS(NS, "animateMotion");
          mo.setAttribute("dur", 2.6 + (i % 3) * 0.5 + "s");
          mo.setAttribute("repeatCount", "indefinite");
          mo.setAttribute("begin", -i * 0.45 + "s");
          mo.setAttribute("path", p);
          dot.appendChild(mo);
          msvg.appendChild(dot);
        }
      });
    };

    /* ===== живые схемы подстраниц ===== */
    const fmaps = $$(".fmap");
    const drawF = (m) => {
      const svg = m.querySelector(".fmap__wires");
      if (!svg) return;
      svg.innerHTML = "";
      const bx = (el) => {
        const a = el.offsetLeft,
          b = el.offsetTop;
        return {
          l: a,
          t: b,
          r: a + el.offsetWidth,
          b: b + el.offsetHeight,
          cx: a + el.offsetWidth / 2,
          cy: b + el.offsetHeight / 2,
        };
      };
      const add = (tag, attrs, parent = svg) => {
        const e = d.createElementNS(NS, tag);
        for (const k in attrs) e.setAttribute(k, attrs[k]);
        parent.appendChild(e);
        return e;
      };
      const L = m.dataset.links || "";
      L.split(L.includes(";") ? ";" : ",").forEach((raw, i) => {
        const mm = raw.trim().match(/^([a-z0-9]+)(<>|>|-)([a-z0-9]+)(!v)?$/i);
        if (!mm) return;
        const a = mm[1],
          b = mm[3],
          both = mm[2] === "<>",
          plain = mm[2] === "-",
          fv = !!mm[4];
        const ea = m.querySelector(`[data-id="${a}"]`),
          eb = m.querySelector(`[data-id="${b}"]`);
        if (!ea || !eb) return;
        const A = bx(ea),
          B = bx(eb);
        const g = 5;
        let p, end, ang;
        // узкий зазор между колонками (телефон): провод идёт прямо, если карточки на одном уровне
        const gapX = Math.max(B.l - A.r, A.l - B.r),
          ovY = Math.min(A.b, B.b) - Math.max(A.t, B.t);
        const narrow = !fv && gapX >= -1 && gapX < 40;
        if (narrow && ovY > 36) {
          const y = Math.min(
            Math.max(B.cy, Math.max(A.t, B.t) + 18),
            Math.min(A.b, B.b) - 18,
          );
          const rt = B.l >= A.r - 1,
            x1 = rt ? A.r + g : A.l - g,
            x2 = rt ? B.l - g : B.r + g;
          p = `M${x1},${y} L${x2},${y}`;
          end = [x2, y];
          ang = rt ? 0 : 180;
        } else if (narrow && (B.t >= A.b - 1 || A.t >= B.b - 1)) {
          const dn = B.t >= A.b - 1;
          const x1 = Math.min(Math.max(B.cx, A.l + 18), A.r - 18),
            x2 = Math.min(Math.max(A.cx, B.l + 18), B.r - 18);
          const y1 = dn ? A.b + g : A.t - g,
            y2 = dn ? B.t - g : B.b + g,
            mid = (y1 + y2) / 2;
          p = `M${x1},${y1} C${x1},${mid} ${x2},${mid} ${x2},${y2}`;
          end = [x2, y2];
          ang = dn ? 90 : 270;
        } else if (!fv && B.l >= A.r - 1) {
          const y1 = Math.min(Math.max(B.cy, A.t + 18), A.b - 18),
            y2 = Math.min(Math.max(A.cy, B.t + 18), B.b - 18),
            mid = (A.r + B.l) / 2;
          p = `M${A.r + g},${y1} C${mid},${y1} ${mid},${y2} ${B.l - g},${y2}`;
          end = [B.l - g, y2];
          ang = 0;
        } else if (!fv && A.l >= B.r - 1) {
          const y1 = Math.min(Math.max(B.cy, A.t + 18), A.b - 18),
            y2 = Math.min(Math.max(A.cy, B.t + 18), B.b - 18),
            mid = (B.r + A.l) / 2;
          p = `M${A.l - g},${y1} C${mid},${y1} ${mid},${y2} ${B.r + g},${y2}`;
          end = [B.r + g, y2];
          ang = 180;
        } else if (fv ? B.cy > A.cy : B.t >= A.b - 1) {
          const x1 = Math.min(Math.max(B.cx, A.l + 18), A.r - 18),
            x2 = Math.min(Math.max(A.cx, B.l + 18), B.r - 18),
            mid = (A.b + B.t) / 2;
          p = `M${x1},${A.b + g} C${x1},${mid} ${x2},${mid} ${x2},${B.t - g}`;
          end = [x2, B.t - g];
          ang = 90;
        } else {
          const x1 = Math.min(Math.max(B.cx, A.l + 18), A.r - 18),
            x2 = Math.min(Math.max(A.cx, B.l + 18), B.r - 18),
            mid = (B.b + A.t) / 2;
          p = `M${x1},${A.t - g} C${x1},${mid} ${x2},${mid} ${x2},${B.b + g}`;
          end = [x2, B.b + g];
          ang = 270;
        }
        add("path", { d: p, class: "w" });
        add("path", { d: p, class: "f" });
        if (!plain)
          add("path", {
            d: "M0,0 L-9,-5 L-9,5 Z",
            class: "hd",
            transform: `translate(${end[0]},${end[1]}) rotate(${ang})`,
          });
        if (both) {
          const m0 = p.match(/^M([0-9.-]+),([0-9.-]+)/);
          if (m0)
            add("path", {
              d: "M0,0 L-9,-5 L-9,5 Z",
              class: "hd",
              transform: `translate(${m0[1]},${m0[2]}) rotate(${ang + 180})`,
            });
        }
        if (!reduce) {
          const dot = add("circle", { r: 4.5 });
          add(
            "animateMotion",
            {
              dur: "2.4s",
              repeatCount: "indefinite",
              begin: `${-(i * 0.37) % 2.4}s`,
              path: p,
              ...(both || plain
                ? {
                    keyPoints: "0;1;0",
                    keyTimes: "0;.5;1",
                    calcMode: "linear",
                    dur: "4.8s",
                  }
                : {}),
            },
            dot,
          );
        }
      });
    };
    const drawAll = () => {
      if (!alive) return;
      wire();
      fmaps.forEach((m) => {
        try {
          drawF(m);
        } catch (e) {
          console.error(e);
        }
      });
    };
    drawAll();
    on(window, "resize", drawAll);
    on(window, "load", drawAll);
    d.fonts?.ready.then(drawAll);
    if (window.ResizeObserver) {
      const ro = new ResizeObserver(drawAll);
      fmaps.forEach((m) => ro.observe(m));
      if (map) ro.observe(map);
      offs.push(() => ro.disconnect());
    }
    fmaps.forEach((m) =>
      m.querySelectorAll("img").forEach((im) => on(im, "load", drawAll)),
    );

    /* ===== схемы на узком экране: показываем целиком (уменьшены под ширину) ===== */
    const fscrolls = $$(".fscroll").filter((fs) => fs.querySelector(".fmap"));
    const resetFit = (fs, m, orig) => {
      fs.classList.remove("is-fit");
      fs.style.height = "";
      m.style.transform = "";
      m.style.width = "";
      if (orig) orig.style.transform = "";
    };
    const fitMaps = () => {
      if (!alive) return;
      fscrolls.forEach((fs) => {
        const m = fs.querySelector(".fmap"),
          orig = m.querySelector(".fmap__orig");
        // сброс к исходному виду, чтобы измерить настоящую ширину схемы
        resetFit(fs, m, orig);
        const natural = m.scrollWidth;
        const cs = getComputedStyle(fs);
        const avail =
          fs.clientWidth -
          parseFloat(cs.paddingLeft) -
          parseFloat(cs.paddingRight);
        if (natural <= avail + 2) return;
        const k = avail / natural;
        fs.classList.add("is-fit");
        m.style.width = natural + "px";
        m.style.transform = `scale(${k})`;
        // кнопка 🔍 внутри схемы остаётся обычного размера
        if (orig) orig.style.transform = `scale(${1 / k})`;
        fs.style.height =
          m.offsetHeight * k +
          parseFloat(cs.paddingTop) +
          parseFloat(cs.paddingBottom) +
          "px";
      });
    };
    offs.push(() =>
      fscrolls.forEach((fs) => {
        const m = fs.querySelector(".fmap");
        resetFit(fs, m, m.querySelector(".fmap__orig"));
      }),
    );
    fitMaps();
    on(window, "resize", fitMaps);
    d.fonts?.ready.then(fitMaps);
    if (window.ResizeObserver && fscrolls.length) {
      const widths = new Map();
      const fro = new ResizeObserver((es) => {
        if (es.some((e) => widths.get(e.target) !== e.contentRect.width)) {
          es.forEach((e) => widths.set(e.target, e.contentRect.width));
          fitMaps();
        }
      });
      fscrolls.forEach((fs) => fro.observe(fs));
      offs.push(() => fro.disconnect());
    }

    /* ===== просмотр схем и скриншотов (лупа) ===== */
    const lb = $("#lb");
    if (lb) {
      const img = lb.querySelector("img"),
        cap = lb.querySelector("p");
      let last;
      const close = () => {
        lb.classList.remove("is-open");
        last?.focus();
      };
      $$("[data-zoom]").forEach((b) =>
        on(b, "click", () => {
          last = b;
          const own = b.querySelector("img");
          img.src =
            b.dataset.zoom || (own && (own.currentSrc || own.src)) || "";
          img.alt = cap.textContent = b.dataset.cap || "";
          lb.classList.add("is-open");
          lb.querySelector("button").focus();
        }),
      );
      on(lb, "click", close);
      on(window, "keydown", (e) => e.key === "Escape" && close());
    }

    /* ===== наклон оборудования за курсором ===== */
    if (!reduce)
      $$(".pcard__stage").forEach((s) => {
        const im = s.querySelector("img");
        if (!im) return;
        on(s, "pointermove", (e) => {
          const r = s.getBoundingClientRect();
          im.style.setProperty(
            "--ry",
            ((e.clientX - r.left) / r.width - 0.5) * 22 + "deg",
          );
          im.style.setProperty(
            "--rx",
            (0.5 - (e.clientY - r.top) / r.height) * 16 + "deg",
          );
        });
        on(s, "pointerleave", () => {
          im.style.setProperty("--ry", "0deg");
          im.style.setProperty("--rx", "0deg");
        });
      });

    /* ===== лента скриншотов ===== */
    const rail = $("#rail");
    $$("[data-rail]").forEach((b) =>
      on(b, "click", () => {
        if (!rail) return;
        const step = (rail.querySelector(".shot")?.offsetWidth || 500) + 20;
        rail.scrollBy({
          left: step * +b.dataset.rail,
          behavior: reduce ? "auto" : "smooth",
        });
      }),
    );

    /* ===== прокрутка: параллакс фото и линия этапов ===== */
    const pars = $$("[data-par]"),
      flow = $("#flow"),
      stepsLi = flow ? [...flow.querySelectorAll("li")] : [];
    let ticking = false;
    const onScroll = () => {
      ticking = false;
      if (!alive) return;
      const vh = innerHeight;
      $$(".rv:not(.is-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < vh * 0.9)
          el.classList.add("is-in");
      });
      if (!reduce)
        pars.forEach((img) => {
          const r = img.parentElement.getBoundingClientRect();
          if (r.bottom < 0 || r.top > vh) return;
          const k = (r.top + r.height / 2 - vh / 2) / vh;
          img.style.translate = `0 ${(-k * 14).toFixed(2)}%`;
        });
      if (flow) {
        const r = flow.getBoundingClientRect();
        const p = Math.max(
          0,
          Math.min(1, (vh * 0.72 - r.top) / Math.max(r.height, vh * 0.35)),
        );
        flow.style.setProperty("--p", p.toFixed(3));
        stepsLi.forEach((li, i) =>
          li.classList.toggle("is-done", p >= (i + 0.15) / stepsLi.length),
        );
      }
    };
    on(
      window,
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          raf(onScroll);
        }
      },
      { passive: true },
    );
    onScroll();

    return () => {
      alive = false;
      offs.forEach((f) => f());
      timers.forEach(clearTimeout);
      rafs.forEach(cancelAnimationFrame);
      clearTimeout(timer);
    };
  }, [pathname, lang]);

  return null;
}
