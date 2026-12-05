"use client";

import "./TermsOfUse.scss";
import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Breadcrumb from "../../product/ui/Breadcrumb/Breadcrumb.jsx";

/* ---------- иконки ---------- */
const CheckIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M5 12l5 5L20 7" />
  </svg>
);

const AdminIcon = () => (
  <svg viewBox="0 0 24 24">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18M8 14h4" />
    <circle cx="16" cy="14" r="1.5" />
  </svg>
);

const UsersIcon = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 20c.8-3.4 3.2-5 6-5s5.2 1.6 6 5" />
    <circle cx="17" cy="9" r="2.4" />
    <path d="M16 14.2c2.4.2 4.2 1.8 5 4.8" />
  </svg>
);

const InfoIcon = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" />
    <path d="M12 11v6M12 7.5v.5" />
  </svg>
);

const CopyrightIcon = () => (
  <svg viewBox="0 0 24 24">
    <circle cx="12" cy="12" r="9" />
    <path d="M15 9.5a3.5 3.5 0 1 0 0 5" />
  </svg>
);

const ShieldIcon = () => (
  <svg viewBox="0 0 24 24">
    <path d="M12 3l8 3v6c0 4.5-3.4 8-8 9-4.6-1-8-4.5-8-9V6z" />
    <path d="M12 8v5M12 16v.5" />
  </svg>
);

const RULE_ICONS = [InfoIcon, CopyrightIcon, ShieldIcon];

/* Подписи-метки над блоками (их нет в JSON, поэтому лежат здесь) */
const LABELS = {
  ru: {
    admin: "Администрация",
    users: "Пользователи",
    tags: ["Информационный характер", "Авторские права", "Ответственность"],
  },
  ky: {
    admin: "Администрация",
    users: "Колдонуучулар",
    tags: ["Маалыматтык мүнөз", "Автордук укуктар", "Жоопкерчилик"],
  },
  en: {
    admin: "Administration",
    users: "Users",
    tags: ["Information only", "Copyright", "Liability"],
  },
};

const getLabels = (lang = "ru") => {
  const l = lang.toLowerCase();
  if (l.startsWith("ky") || l.startsWith("kg")) return LABELS.ky;
  if (l.startsWith("en")) return LABELS.en;
  return LABELS.ru;
};

// убираем «• » в начале пунктов — вместо точки рисуется галочка
const clean = (str) => String(str).replace(/^\s*[•·-]\s*/, "");

/* ---------- страница ---------- */
const TermsOfUse = () => {
  const { t, i18n } = useTranslation();
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const labels = getLabels(i18n.language);

  const list = (key) => {
    const v = t(key, { returnObjects: true });
    return Array.isArray(v) ? v : [];
  };

  // Заголовок: последнее слово подсвечиваем зелёным
  const title = t("termsOfUse.title");
  const cut = title.lastIndexOf(" ");
  const titleStart = cut > 0 ? title.slice(0, cut) : title;
  const titleAccent = cut > 0 ? title.slice(cut + 1) : "";

  // intro: первая строка — подзаголовок, остальное — карточка «Информационный характер»
  const [lead, ...introRest] = t("termsOfUse.intro")
    .split("\n")
    .map((x) => x.trim())
    .filter(Boolean);

  const columns = [
    {
      Icon: AdminIcon,
      eyebrow: labels.admin,
      title: t("termsOfUse.administration.title"),
      items: list("termsOfUse.administration.list").map(clean),
      delay: "",
    },
    {
      Icon: UsersIcon,
      eyebrow: labels.users,
      title: t("termsOfUse.users.title"),
      items: list("termsOfUse.users.list").map(clean),
      delay: "d1",
    },
  ];

  // Карточки снизу: вторая строка intro + все абзацы footer
  const rules = [...introRest, ...list("termsOfUse.footer")].map((text, i) => ({
    text,
    tag: labels.tags[i] || "",
  }));

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // 1. Появление блоков при прокрутке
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

    // 2. Полоска прогресса прокрутки
    const onScroll = () => {
      const bar = progressRef.current;
      if (!bar) return;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      bar.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // 3. 3D-наклон карточек правил за курсором
    const cleanups = [];
    if (!reduceMotion) {
      root.querySelectorAll(".rc").forEach((card) => {
        const move = (e) => {
          const r = card.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width - 0.5;
          const y = (e.clientY - r.top) / r.height - 0.5;
          card.style.transition = "transform .1s";
          card.style.transform = `perspective(900px) rotateX(${-y * 7}deg) rotateY(${x * 9}deg) translateY(-6px)`;
        };
        const leave = () => {
          card.style.transition = "";
          card.style.transform = "";
        };
        card.addEventListener("mousemove", move);
        card.addEventListener("mouseleave", leave);
        cleanups.push(() => {
          card.removeEventListener("mousemove", move);
          card.removeEventListener("mouseleave", leave);
        });
      });
    }

    return () => {
      io?.disconnect();
      window.removeEventListener("scroll", onScroll);
      cleanups.forEach((fn) => fn());
    };
  }, [rules.length]);

  return (
    <div className="terms-page" ref={rootRef}>
      <div className="progress" ref={progressRef} />

      {/* ===== Хлебные крошки (как на странице «О компании») ===== */}
      <div className="page-crumbs">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: t("termsOfUse.breadcrumbs.home"), path: "/" },
              { label: t("termsOfUse.breadcrumbs.current"), path: "" },
            ]}
          />
        </div>
      </div>

      {/* ===== Hero ===== */}
      <section className="phero">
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
            <p className="lead rv d2">{lead}</p>
          </div>

          <div className="shieldwrap rv d2" aria-hidden="true">
            <svg className="rings" viewBox="0 0 400 400">
              <circle className="r1" cx="200" cy="200" r="190" />
              <circle className="r2" cx="200" cy="200" r="150" />
              <circle className="r3" cx="200" cy="200" r="112" />
            </svg>
            <svg className="shield" viewBox="0 0 120 140">
              <defs>
                <linearGradient id="terms-doc-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#2FD07F" />
                  <stop offset="1" stopColor="#038D4B" />
                </linearGradient>
              </defs>
              <path
                className="sfill"
                fill="url(#terms-doc-grad)"
                d="M24 8h52l28 28v88a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V16a8 8 0 0 1 8-8z"
              />
              <path
                className="sline"
                d="M24 8h52l28 28v88a8 8 0 0 1-8 8H24a8 8 0 0 1-8-8V16a8 8 0 0 1 8-8z"
              />
              <path className="fold" d="M76 8v28h28" />
              <path className="ln l1" d="M34 62h52" />
              <path className="ln l2" d="M34 78h52" />
              <path className="ln l3" d="M34 94h32" />
              <circle className="seal" cx="84" cy="108" r="13" />
              <path className="sealck" d="M78 108l4 4 8-8" />
            </svg>
            <span className="ping p1" />
            <span className="ping p2" />
          </div>
        </div>
      </section>

      {/* ===== Условия ===== */}
      <section className="terms-main">
        <div className="wrap">
          <div className="twocol">
            {columns.map(({ Icon, eyebrow, title, items, delay }, i) => (
              <div className={`lc rv ${delay}`} key={i}>
                <div className="lh">
                  <i>
                    <Icon />
                  </i>
                  <div>
                    <span className="eyebrow">{eyebrow}</span>
                    <h2>{title}</h2>
                  </div>
                </div>
                <ul>
                  {items.map((item, j) => (
                    <li key={j}>
                      <b>
                        <CheckIcon />
                      </b>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="rules">
            {rules.map((rule, i) => {
              const Icon = RULE_ICONS[i] || InfoIcon;
              const isLast = i === rules.length - 1;
              return (
                <div
                  key={i}
                  className={`rc rv ${i ? `d${Math.min(i, 2)}` : ""} ${isLast ? "accent" : ""}`}
                >
                  <i>
                    <Icon />
                  </i>
                  {rule.tag && <span className="tag">{rule.tag}</span>}
                  <p>{rule.text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default TermsOfUse;
