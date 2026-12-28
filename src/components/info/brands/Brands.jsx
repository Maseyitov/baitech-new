"use client";

import React, { useEffect, useRef } from "react";
import "./BrandsPage.scss";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import Breadcrumb from "../../product/ui/Breadcrumb/Breadcrumb.jsx";

import {
  LuAlarmSmoke,
  LuPresentation,
  LuCctv,
  LuNetwork,
  LuScanFace,
  LuLockKeyhole,
  LuHeadphones,
  LuShieldCheck,
  LuWrench,
  LuArrowRight,
} from "react-icons/lu";

import panelsImg from "../../../../assets/png/Brands/panels.jpg";
import surveillanceImg from "../../../../assets/png/Brands/surveillance.jpg";
import accessControlImg from "../../../../assets/png/Brands/access-control.jpg";
import smartLocksImg from "../../../../assets/png/Brands/smart-locks.jpg";

const ICONS = {
  fireAlarm: <LuAlarmSmoke />,
  interactivePanels: <LuPresentation />,
  surveillance: <LuCctv />,
  networking: <LuNetwork />,
  accessControl: <LuScanFace />,
  smartLocks: <LuLockKeyhole />,
};

// Бренды, у которых есть своя страница
const BRAND_PAGES = {
  Hikvision: "/brands/hikvision",
  "Dahua Technology": "/brands/dahua",
};

const CLOSING_ICONS = [
  <LuHeadphones key="support" />,
  <LuShieldCheck key="warranty" />,
  <LuWrench key="service" />,
];

// В Next.js импорт картинки — это объект { src }, в обычном React — строка
const toSrc = (img) => (typeof img === "string" ? img : img?.src);

const PHOTOS = {
  interactivePanels: { src: toSrc(panelsImg), pos: "center 20%" },
  surveillance: { src: toSrc(surveillanceImg), pos: "center" },
  accessControl: { src: toSrc(accessControlImg), pos: "center" },
  smartLocks: { src: toSrc(smartLocksImg), pos: "30% center" },
};

// Анимированная сеть — для «Слаботочные и СКС-системы»
const NetworkArt = () => (
  <svg
    className="net"
    viewBox="0 0 400 210"
    preserveAspectRatio="xMidYMid slice"
  >
    <g className="links">
      <path d="M200 105 L80 50" />
      <path d="M200 105 L80 160" />
      <path d="M200 105 L320 50" />
      <path d="M200 105 L320 160" />
      <path d="M80 50 L30 105" />
      <path d="M80 160 L30 105" />
      <path d="M320 50 L370 105" />
      <path d="M320 160 L370 105" />
      <path d="M80 50 L320 50" />
      <path d="M80 160 L320 160" />
    </g>
    <g className="pulses">
      <circle r="3.5">
        <animateMotion
          dur="2.4s"
          repeatCount="indefinite"
          path="M200 105 L80 50 L30 105"
        />
      </circle>
      <circle r="3.5">
        <animateMotion
          dur="2.8s"
          repeatCount="indefinite"
          begin=".6s"
          path="M200 105 L320 160 L370 105"
        />
      </circle>
      <circle r="3.5">
        <animateMotion
          dur="3.2s"
          repeatCount="indefinite"
          begin="1.1s"
          path="M80 160 L320 160 L320 50"
        />
      </circle>
      <circle r="3.5">
        <animateMotion
          dur="2.6s"
          repeatCount="indefinite"
          begin="1.6s"
          path="M370 105 L320 50 L80 50"
        />
      </circle>
    </g>
    <g className="nodes">
      <circle cx="200" cy="105" r="14" className="hub" />
      <circle cx="80" cy="50" r="8" />
      <circle cx="80" cy="160" r="8" />
      <circle cx="320" cy="50" r="8" />
      <circle cx="320" cy="160" r="8" />
      <circle cx="30" cy="105" r="6" />
      <circle cx="370" cy="105" r="6" />
    </g>
  </svg>
);

// Анимированный датчик — для «Охранно-пожарная сигнализация»
const FireAlarmArt = () => (
  <svg
    className="fire"
    viewBox="0 0 400 210"
    preserveAspectRatio="xMidYMid slice"
  >
    <defs>
      {/* волны видны только под потолком */}
      <clipPath id="brands-fire-clip">
        <rect x="0" y="34" width="400" height="176" />
      </clipPath>
    </defs>
    <g className="smoke">
      <circle cx="150" cy="200" r="5" />
      <circle cx="185" cy="200" r="7" />
      <circle cx="220" cy="200" r="6" />
      <circle cx="255" cy="200" r="5" />
      <circle cx="200" cy="200" r="4" />
    </g>
    <g className="waves" clipPath="url(#brands-fire-clip)">
      <circle cx="200" cy="40" r="40" />
      <circle cx="200" cy="40" r="40" />
      <circle cx="200" cy="40" r="40" />
    </g>
    <path className="ceiling" d="M40 22H360" />
    <rect className="base" x="160" y="22" width="80" height="10" rx="3" />
    <path className="body" d="M150 32h100c0 14-22 22-50 22s-50-8-50-22z" />
    <path className="vents" d="M178 40h44M184 46h32" />
    <circle className="led" cx="232" cy="38" r="3.2" />
  </svg>
);

const ART = {
  fireAlarm: <FireAlarmArt />,
  networking: <NetworkArt />,
};

const CATEGORY_KEYS = [
  "fireAlarm",
  "interactivePanels",
  "surveillance",
  "networking",
  "accessControl",
  "smartLocks",
];

// Бренды, которые летают по орбите в hero
const ORBIT_BRANDS = [
  "Hikvision",
  "Dahua",
  "Samsung",
  "LG",
  "AJAX",
  "ZKTeco",
  "Ubiquiti",
  "TP-Link",
];

/* Короткие подписи из дизайна (их нет в JSON, поэтому лежат здесь) */
const LABELS = {
  ru: {
    eyebrow: "Бренды",
    closing: ["Техническая поддержка", "Гарантия", "Сервисное обслуживание"],
  },
  ky: {
    eyebrow: "Брендтер",
    closing: ["Техникалык колдоо", "Кепилдик", "Сервистик тейлөө"],
  },
  en: {
    eyebrow: "Brands",
    closing: ["Technical support", "Warranty", "Service maintenance"],
  },
};

const getLabels = (lang = "ru") => {
  const l = lang.toLowerCase();
  if (l.startsWith("ky") || l.startsWith("kg")) return LABELS.ky;
  if (l.startsWith("en")) return LABELS.en;
  return LABELS.ru;
};

// Заголовок: два последних слова — зелёным с новой строки
const splitTitle = (title) => {
  const words = title.split(" ");
  if (words.length < 3) return [title, ""];
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
};

// Итоговый текст: выделяем кусок от «—» до первой точки
const renderConclusion = (text) => {
  const dash = text.indexOf(" — ");
  if (dash < 0) return text;
  const end = text.indexOf(". ", dash);
  if (end < 0) return text;
  return (
    <>
      {text.slice(0, dash + 3)}
      <em>{text.slice(dash + 3, end + 1)}</em>
      {text.slice(end + 1)}
    </>
  );
};

const BrandsPage = () => {
  const { t, i18n } = useTranslation();
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const labels = getLabels(i18n.language);

  const list = (key) => {
    const v = t(key, { returnObjects: true });
    return Array.isArray(v) ? v : [];
  };

  const [titleStart, titleAccent] = splitTitle(t("brandsPage.title"));

  const categories = CATEGORY_KEYS.map((key) => ({
    key,
    title: t(`brandsPage.categories.${key}.title`),
    brands: list(`brandsPage.categories.${key}.brands`),
  }));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const revealEls = root.querySelectorAll(".rv");
    let io;
    if (reduceMotion || !("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("in"));
    } else {
      io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.15 },
      );
      revealEls.forEach((el) => io.observe(el));
    }

    const onScroll = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section className="brands-page" ref={rootRef}>
      <div className="progress" ref={progressRef} />

      {/* Хлебные крошки (как на странице «О компании») */}
      <div className="page-crumbs">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: t("brandsPage.breadcrumbs.home"), path: "/" },
              { label: t("brandsPage.breadcrumbs.current"), path: "" },
            ]}
          />
        </div>
      </div>

      <div className="phero">
        <div className="gridbg" />
        <div className="wrap">
          <div>
            <h1 className="rv d1">
              {titleStart}
              {titleAccent && (
                <>
                  <br />
                  <span>{titleAccent}</span>
                </>
              )}
            </h1>
            <p className="lead rv d2">{t("brandsPage.description")}</p>
          </div>

          <div className="orbit rv d2" aria-hidden="true">
            <div className="core">
              <LuShieldCheck />
            </div>
            <div className="ring r1" />
            <div className="ring r2" />
            <div className="spin">
              {ORBIT_BRANDS.map((name, i) => {
                const a = (i / ORBIT_BRANDS.length) * 2 * Math.PI;
                return (
                  <span
                    key={name}
                    style={{
                      left: `${(50 + 44 * Math.sin(a)).toFixed(1)}%`,
                      top: `${(50 - 44 * Math.cos(a)).toFixed(1)}%`,
                    }}
                  >
                    {name}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      <div className="brands-main">
        <div className="wrap">
          <div className="head rv">
            <span className="eyebrow">{labels.eyebrow}</span>
            <h2>{t("brandsPage.subtitle")}</h2>
          </div>

          <div className="bgrid">
            {categories.map(({ key, title, brands }, i) => {
              const photo = PHOTOS[key];
              const delay = i % 3 ? `d${i % 3}` : "";
              return (
                <article className={`bc rv ${delay}`} key={key}>
                  <div className={`bimg ${photo ? "" : "dark"}`}>
                    {photo ? (
                      <img
                        src={photo.src}
                        alt={title}
                        loading="lazy"
                        style={{ objectPosition: photo.pos }}
                      />
                    ) : (
                      ART[key]
                    )}
                    <span className="bn">{String(i + 1).padStart(2, "0")}</span>
                  </div>
                  <div className="bbody">
                    <i>{ICONS[key]}</i>
                    <h3>{title}</h3>
                    <ul>
                      {brands.map((brand, j) => {
                        const page =
                          key === "surveillance" && BRAND_PAGES[brand];
                        return page ? (
                          <li key={j} className="has-page">
                            <Link href={page}>
                              {brand}
                              <LuArrowRight aria-hidden="true" />
                            </Link>
                          </li>
                        ) : (
                          <li key={j}>{brand}</li>
                        );
                      })}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>

          <div className="closing rv">
            <p>{renderConclusion(t("brandsPage.conclusion"))}</p>
            <div className="cl3">
              {labels.closing.map((label, i) => (
                <div key={i}>
                  <i>{CLOSING_ICONS[i]}</i>
                  {label}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BrandsPage;
