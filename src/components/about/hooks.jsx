"use client";
import { useEffect, useRef, useState } from "react";

export const cx = (...c) => c.filter(Boolean).join(" ");

/** true, если у пользователя включено «уменьшить движение» */
export function useReducedMotion() {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener?.("change", update);
    return () => mq.removeEventListener?.("change", update);
  }, []);
  return reduced;
}

/** Один раз становится true, когда элемент попал в экран */
export function useInView({ threshold = 0.15, rootMargin = "0px" } = {}) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      // Очень старый браузер — просто показываем сразу
      const id = requestAnimationFrame(() => setInView(true));
      return () => cancelAnimationFrame(id);
    }
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold, rootMargin },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, rootMargin]);
  return [ref, inView];
}

/** Обёртка: добавляет класс .in при появлении на экране */
export function Reveal({
  as: Tag = "div",
  className = "",
  threshold,
  children,
  ...rest
}) {
  const [ref, inView] = useInView({ threshold });
  return (
    <Tag ref={ref} className={cx(className, inView && "in")} {...rest}>
      {children}
    </Tag>
  );
}

/** Счётчик от 0 до `to` при появлении на экране */
export function CountUp({ to, duration = 1200 }) {
  const reduced = useReducedMotion();
  const [ref, inView] = useInView({ threshold: 0.6 });
  const [value, setValue] = useState(0);
  // Без анимации — сразу итог; пока не на экране — 0
  const shown = reduced ? to : inView ? value : 0;

  useEffect(() => {
    if (reduced || !inView) return;
    let raf;
    const t0 = performance.now();
    const step = (t) => {
      const p = Math.min((t - t0) / duration, 1);
      setValue(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, to, duration, reduced]);

  return <span ref={ref}>{shown}</span>;
}

/** Плавная прокрутка к секции (учитывает липкое подменю и «уменьшить движение») */
export function scrollToSection(e, id) {
  const el = document.getElementById(id);
  if (!el) return;
  e?.preventDefault();
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const offset = parseFloat(getComputedStyle(el).scrollMarginTop) || 0;
  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  history.replaceState(null, "", `#${id}`);
}

/** id секции, которая сейчас в середине экрана */
export function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const key = ids.join("|");
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    const list = key.split("|");
    list.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    // выше первой секции (в hero) — ничего не подсвечиваем
    const first = document.getElementById(list[0]);
    const onScroll = () => {
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.5)
        setActive(null);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, [key]);
  return active;
}
