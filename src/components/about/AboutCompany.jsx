"use client";
import React, { useEffect, useRef } from "react";
import localFont from "next/font/local";
import { useTranslation } from "react-i18next";
import Breadcrumb from "../product/ui/Breadcrumb/Breadcrumb.jsx";
import Hero from "./sections/Hero";
import SubNav from "./sections/SubNav";
import Stats from "./sections/Stats";
import Directions from "./sections/Directions";
import Ticker from "./sections/Ticker";
import Goal from "./sections/Goal";
import Partners from "./sections/Partners";
import Team from "./sections/Team";
import Values from "./sections/Values";
import "./AboutCompany.scss";

// Manrope лежит в проекте (латиница + кириллица, толщины 200–800) — сборка не зависит от Google Fonts
const manrope = localFont({
  src: "../../app/fonts/manrope-latin-cyrillic.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});

const AboutCompany = () => {
  const { t } = useTranslation();
  const rootRef = useRef(null);
  const barRef = useRef(null);

  // полоса прогресса + параллакс фона hero и «Цели»
  useEffect(() => {
    const root = rootRef.current;
    const bar = barRef.current;
    if (!root || !bar) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const hero = root.querySelector(".ac-hero");
    const heroBg = root.querySelector(".ac-hero-bg");
    const heroWrap = root.querySelector(".ac-hero .ac-wrap");
    const goal = root.querySelector(".ac-goal");
    const goalBg = root.querySelector(".ac-goal-bg");
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = window.innerHeight;
      const h = document.documentElement.scrollHeight - vh;
      bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      if (reduced) return;

      if (hero && heroBg && heroWrap) {
        const r = hero.getBoundingClientRect();
        if (r.bottom > 0) {
          const s = Math.max(0, -r.top);
          heroBg.style.transform = `translate3d(0, ${s * 0.35}px, 0)`;
          heroWrap.style.transform = `translate3d(0, ${s * 0.2}px, 0)`;
          heroWrap.style.opacity = String(
            Math.max(0, 1 - s / (r.height * 0.75)),
          );
        }
      }
      if (goal && goalBg) {
        const r = goal.getBoundingClientRect();
        if (r.bottom > 0 && r.top < vh) {
          // p: 0 — блок только появился снизу, 1 — уходит вверх
          const p = Math.min(Math.max((vh - r.top) / (vh + r.height), 0), 1);
          const shift = (p - 0.5) * -360; // фон едет на ~360px за проход блока
          const zoom = 1.18 - p * 0.13; // и плавно «отъезжает» 1.18 → 1.05
          goalBg.style.transform = `translate3d(0, ${shift.toFixed(1)}px, 0) scale(${zoom.toFixed(3)})`;
        }
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // 3D-наклон карточек и «магнитные» кнопки — только для мыши и без reduced motion
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const finePointer = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    if (reduced || !finePointer) return;

    const offs = [];
    const on = (el, ev, fn) => {
      el.addEventListener(ev, fn);
      offs.push(() => el.removeEventListener(ev, fn));
    };

    root.querySelectorAll(".ac-card").forEach((c) => {
      on(c, "mousemove", (e) => {
        const r = c.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        c.style.transition = "transform .1s";
        c.style.transform = `perspective(900px) rotateX(${-y * 8}deg) rotateY(${x * 10}deg) translateY(-6px)`;
      });
      on(c, "mouseleave", () => {
        c.style.transition = "";
        c.style.transform = "";
      });
    });

    root.querySelectorAll(".ac-btn").forEach((b) => {
      on(b, "mousemove", (e) => {
        const r = b.getBoundingClientRect();
        b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px,${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
      });
      on(b, "mouseleave", () => {
        b.style.transform = "";
      });
    });

    return () => offs.forEach((off) => off());
  }, []);

  return (
    <>
      <div className="ac-crumbs-bar">
        <Breadcrumb
          items={[
            { label: t("aboutCompany.breadcrumbs.home"), path: "/" },
            { label: t("aboutCompany.breadcrumbs.current"), path: "" },
          ]}
        />
      </div>

      <div ref={rootRef} className={`about-company ${manrope.variable}`}>
        <div ref={barRef} className="ac-progress" aria-hidden="true" />

        <Hero />
        <SubNav />
        <Stats />
        <Directions />
        <Ticker />
        <Goal />
        <Partners />
        <Team />
        <Values />
      </div>
    </>
  );
};

export default AboutCompany;
