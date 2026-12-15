"use client";
import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useAcademyText, useCourseText } from "../i18n";
import { motionAllowed } from "../utils";
import { IMG } from "../images";
import "../styles/gallery-dealer.scss";

/* Галерея: лента фото (кнопки, клавиши, перетаскивание мышью) и окно просмотра.
   Фото добавляются в админке («Академия: галерея»). Пока там пусто,
   показываются встроенные PHOTOS ниже (подписи — в i18n, gallery.items).
   contain: true — фото товара на белом фоне (показывается целиком),
   для фото с занятий поставьте contain: false. */
const PHOTOS = [
  { src: IMG.colorvu, contain: true },
  { src: IMG.dome, contain: true },
  { src: IMG.panovu, contain: true },
  { src: IMG.bullet, contain: true },
  { src: IMG.nvr, contain: true },
];

const srcOf = (img) => (img && typeof img === "object" ? img.src : img);
const GAP = 18;

const Arrow = ({ dir }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d={dir === "left" ? "M15 5l-7 7 7 7" : "M9 5l7 7-7 7"} />
  </svg>
);

export default function Gallery() {
  const T = useCourseText();
  const G = T.gallery;
  const academy = useAcademyText();
  // Фото из админки; пока их нет — встроенные
  const photos = academy?.gallery.length
    ? academy.gallery.map((g) => ({
        thumb: g.thumb,
        full: g.full,
        caption: g.name,
        contain: false,
      }))
    : PHOTOS.map((p, i) => ({
        thumb: srcOf(p.src),
        full: srcOf(p.src),
        caption: G.items[i] || "",
        contain: p.contain,
      }));
  const trackRef = useRef(null);
  const barRef = useRef(null);
  const dragRef = useRef({ down: false, moved: false, x: 0, left: 0 });
  const lastFocusRef = useRef(null);
  const closeRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });
  const [viewer, setViewer] = useState({ open: false, index: 0, swap: false });
  // Окно просмотра рендерится в body только в браузере
  const mounted = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  const step = () => {
    const item = trackRef.current?.querySelector(".bt-item");
    return item ? item.getBoundingClientRect().width + GAP : 300;
  };
  const behavior = () => (motionAllowed() ? "smooth" : "auto");

  // Кнопки «назад/вперёд» и полоска прокрутки
  const update = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setEdges({ start: track.scrollLeft <= 4, end: track.scrollLeft >= max - 4 });
    const bar = barRef.current;
    if (bar) {
      const visible = track.clientWidth / track.scrollWidth;
      const share = Math.max(visible, 0.12);
      bar.style.width = `${share * 100}%`;
      bar.style.transform = `translateX(${max > 0 ? (track.scrollLeft / max) * (1 / share - 1) * 100 : 0}%)`;
    }
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    update();
    track.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);

    // Перетаскивание ленты мышью
    const drag = dragRef.current;
    const onDown = (e) => {
      if (e.pointerType !== "mouse" || e.button !== 0) return;
      if (track.scrollWidth <= track.clientWidth + 1) return;
      drag.down = true;
      drag.moved = false;
      drag.x = e.clientX;
      drag.left = track.scrollLeft;
    };
    const onMove = (e) => {
      if (!drag.down) return;
      const dx = e.clientX - drag.x;
      if (Math.abs(dx) > 5 && !drag.moved) {
        drag.moved = true;
        track.classList.add("bt-drag");
      }
      if (drag.moved) track.scrollLeft = drag.left - dx;
    };
    const onUp = () => {
      if (!drag.down) return;
      drag.down = false;
      if (!drag.moved) return;
      track.classList.remove("bt-drag");
      const w = step();
      track.scrollTo({ left: Math.round(track.scrollLeft / w) * w, behavior: behavior() });
    };
    // Клик после перетаскивания не открывает фото
    const onClick = (e) => {
      if (!drag.moved) return;
      e.preventDefault();
      e.stopPropagation();
      drag.moved = false;
    };
    track.addEventListener("pointerdown", onDown);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerup", onUp);
    track.addEventListener("click", onClick, true);
    return () => {
      track.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      track.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerup", onUp);
      track.removeEventListener("click", onClick, true);
    };
  }, [update]);

  const scrollBy = (dir) => trackRef.current?.scrollBy({ left: dir * step(), behavior: behavior() });

  const onTrackKey = (e) => {
    if (e.target !== trackRef.current) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      scrollBy(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      scrollBy(-1);
    }
  };

  // ---------- окно просмотра ----------

  const count = photos.length;
  const show = useCallback(
    (index) => {
      const next = (index + count) % count;
      if (!motionAllowed()) {
        setViewer((v) => ({ ...v, index: next }));
        return;
      }
      setViewer((v) => ({ ...v, swap: true }));
      setTimeout(() => setViewer((v) => ({ ...v, index: next, swap: false })), 180);
    },
    [count],
  );

  const open = (index) => {
    lastFocusRef.current = document.activeElement;
    setViewer({ open: true, index, swap: false });
  };

  const close = useCallback(() => {
    setViewer((v) => ({ ...v, open: false }));
    lastFocusRef.current?.focus?.();
  }, []);

  useEffect(() => {
    if (!viewer.open) return;
    const root = document.documentElement;
    const prevOverflow = root.style.overflow;
    root.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(viewer.index - 1);
      else if (e.key === "ArrowRight") show(viewer.index + 1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [viewer.open, viewer.index, close, show]);

  const touchX = useRef(null);
  const caption = (i) => photos[i]?.caption || "";
  const current = photos[viewer.index] || photos[0];

  const lightbox = (
    <div
      className={`bt-lb${viewer.open ? " bt-open" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={G.viewer}
      aria-hidden={!viewer.open}
      inert={!viewer.open}
      onClick={(e) => {
        if (e.target === e.currentTarget || e.target.classList.contains("bt-lb-stage")) close();
      }}
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 50) show(viewer.index + (dx < 0 ? 1 : -1));
        touchX.current = null;
      }}
    >
      <div className="bt-lb-top">
        <span>
          {viewer.index + 1} / {count}
        </span>
        <button ref={closeRef} type="button" aria-label={G.close} onClick={close}>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
      <div className="bt-lb-stage">
        {viewer.open && (
          <img className={viewer.swap ? "bt-swap" : undefined} src={current?.full} alt={caption(viewer.index)} />
        )}
        <button type="button" className="bt-lb-prev" aria-label={G.prevPhoto} onClick={() => show(viewer.index - 1)}>
          <Arrow dir="left" />
        </button>
        <button type="button" className="bt-lb-next" aria-label={G.nextPhoto} onClick={() => show(viewer.index + 1)}>
          <Arrow dir="right" />
        </button>
      </div>
      <div className="bt-lb-cap">{caption(viewer.index)}</div>
    </div>
  );

  return (
    <section className="bt-gallery" id="gallery" aria-labelledby="bt-gallery-title">
      <div className="bt-wrap">
        <div className="bt-g-head rv">
          <div>
            <h2 className="bt-g-title" id="bt-gallery-title">
              {G.eyebrow}
            </h2>
            <p className="bt-lead">{G.lead}</p>
          </div>
          <div className="bt-g-nav">
            <button type="button" aria-label={G.prev} aria-controls="bt-grid" disabled={edges.start} onClick={() => scrollBy(-1)}>
              <Arrow dir="left" />
            </button>
            <button type="button" aria-label={G.next} aria-controls="bt-grid" disabled={edges.end} onClick={() => scrollBy(1)}>
              <Arrow dir="right" />
            </button>
          </div>
        </div>
        <div className="bt-track rv" id="bt-grid" ref={trackRef} tabIndex={0} aria-label={G.label} onKeyDown={onTrackKey}>
          {photos.map((photo, i) => (
            <button key={i} type="button" className={`bt-item${photo.contain ? " bt-contain" : ""}`} aria-label={caption(i)} onClick={() => open(i)}>
              <img src={photo.thumb} alt={caption(i)} loading="lazy" draggable={false} />
              <span className="bt-zoom" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                  <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                </svg>
              </span>
            </button>
          ))}
        </div>
        <div className="bt-g-bar" aria-hidden="true">
          <i ref={barRef} />
        </div>
      </div>
      {mounted && createPortal(lightbox, document.body)}
    </section>
  );
}
