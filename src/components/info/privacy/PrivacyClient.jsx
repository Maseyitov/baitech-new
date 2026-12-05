"use client";

import "./Privacy.scss";
import { Fragment, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  LuFileText,
  LuDatabase,
  LuTarget,
  LuScale,
  LuShare2,
  LuShieldCheck,
  LuCookie,
  LuUserCheck,
  LuBaby,
  LuCalendar,
  LuArrowUp,
  LuCheck,
} from "react-icons/lu";
import Breadcrumb from "../../product/ui/Breadcrumb/Breadcrumb.jsx";

/* Иконка для каждого раздела (по id из JSON) */
const SECTION_ICONS = {
  general: LuFileText,
  data: LuDatabase,
  purposes: LuTarget,
  legal: LuScale,
  sharing: LuShare2,
  storage: LuShieldCheck,
  cookies: LuCookie,
  rights: LuUserCheck,
  children: LuBaby,
};

/* Текст с подсветкой мест, которые ещё нужно заполнить: [email], [30] и т.п. */
const RichText = ({ text }) => {
  const parts = String(text).split(/(\[[^\]]+\])/g);
  return parts.map((part, i) =>
    /^\[[^\]]+\]$/.test(part) ? (
      <mark className="fill-me" key={i}>
        {part}
      </mark>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
};

/* Один блок раздела: абзац, список или таблица */
const Block = ({ block }) => {
  if (block.type === "list") {
    return (
      <ul className="pol-list">
        {block.items.map((item, i) => (
          <li key={i}>
            <b>
              <LuCheck />
            </b>
            <span>
              <RichText text={item} />
            </span>
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "table") {
    return (
      <div className="pol-table-wrap">
        <table className={`pol-table cols-${block.head.length}`}>
          <thead>
            <tr>
              {block.head.map((h, i) => (
                <th key={i}>{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, r) => (
              <tr key={r}>
                {row.map((cell, c) => (
                  // data-label — подпись столбца для мобильной версии
                  <td key={c} data-label={block.head[c]}>
                    <RichText text={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  // абзац (может начинаться с жирного «заголовка»)
  return (
    <p className={`pol-p ${block.lead && !block.text ? "pol-lead" : ""}`}>
      {block.lead && <strong>{block.lead}</strong>}
      {block.lead && block.text ? " " : null}
      {block.text && <RichText text={block.text} />}
    </p>
  );
};

/* ---------- страница ---------- */
const PrivacyClient = () => {
  const { t } = useTranslation();
  const rootRef = useRef(null);
  const progressRef = useRef(null);

  const sectionsRaw = t("privacy.sections", { returnObjects: true });
  const sections = Array.isArray(sectionsRaw) ? sectionsRaw : [];
  const [active, setActive] = useState(sections[0]?.id);

  // Заголовок: первое слово белым, остальное зелёным с новой строки
  const title = t("privacy.title");
  const cut = title.indexOf(" ");
  const titleStart = cut > 0 ? title.slice(0, cut) : title;
  const titleAccent = cut > 0 ? title.slice(cut + 1) : "";

  const scrollTo = (id) => (e) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    // адрес вида /privacy#rights — чтобы можно было поделиться ссылкой на раздел
    window.history.replaceState(null, "", `#${id}`);
    setActive(id);
  };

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
        { threshold: 0.08 },
      );
      revealEls.forEach((el) => io.observe(el));
    }

    // 2. Полоска прогресса + подсветка текущего раздела в содержании
    const secEls = [...root.querySelectorAll(".pol-sec")];
    let raf = 0;
    const update = () => {
      raf = 0;
      const h = document.documentElement.scrollHeight - window.innerHeight;
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${h > 0 ? window.scrollY / h : 0})`;
      }
      // текущий раздел — последний, чей верх уже прошёл треть экрана;
      // в самом низу страницы — последний раздел
      const line = window.innerHeight / 3;
      let current = secEls[0]?.id;
      secEls.forEach((el) => {
        if (el.getBoundingClientRect().top <= line) current = el.id;
      });
      if (h > 0 && window.scrollY >= h - 2)
        current = secEls[secEls.length - 1]?.id;
      if (current) setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    update();

    // 3. Если открыли ссылку с #разделом — прокручиваем к нему
    if (window.location.hash) {
      const el = document.getElementById(window.location.hash.slice(1));
      if (el) setTimeout(() => el.scrollIntoView({ block: "start" }), 100);
    }

    return () => {
      io?.disconnect();
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections.length]);

  return (
    <div className="privacy-container" ref={rootRef}>
      <div className="progress" ref={progressRef} />

      {/* ===== Хлебные крошки ===== */}
      <div className="page-crumbs">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: t("privacy.breadcrumbs.home"), path: "/" },
              { label: t("privacy.breadcrumbs.current"), path: "" },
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
            <p className="lead rv d2">{t("privacy.intro")}</p>
            <span className="updated rv d2">
              <LuCalendar />
              {t("privacy.updated")}
            </span>
          </div>

          <div className="shieldwrap rv d2" aria-hidden="true">
            <svg className="rings" viewBox="0 0 400 400">
              <circle className="r1" cx="200" cy="200" r="190" />
              <circle className="r2" cx="200" cy="200" r="150" />
              <circle className="r3" cx="200" cy="200" r="112" />
            </svg>
            <svg className="shield" viewBox="0 0 120 140">
              <defs>
                <linearGradient
                  id="privacy-shield-grad"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0" stopColor="#2FD07F" />
                  <stop offset="1" stopColor="#038D4B" />
                </linearGradient>
              </defs>
              <path
                className="sfill"
                fill="url(#privacy-shield-grad)"
                d="M60 6 108 24v40c0 34-21 58-48 70C33 122 12 98 12 64V24z"
              />
              <path
                className="sline"
                d="M60 6 108 24v40c0 34-21 58-48 70C33 122 12 98 12 64V24z"
              />
              <rect
                className="lock"
                x="42"
                y="62"
                width="36"
                height="30"
                rx="6"
              />
              <path className="shackle" d="M48 62V52a12 12 0 0 1 24 0v10" />
              <circle className="key" cx="60" cy="75" r="4" />
              <path className="key" d="M60 78v6" />
            </svg>
            <span className="ping p1" />
            <span className="ping p2" />
          </div>
        </div>
      </section>

      {/* ===== Текст политики ===== */}
      <section className="pol-main">
        <div className="wrap pol-grid">
          {/* Содержание */}
          <aside className="pol-toc">
            <nav aria-label={t("privacy.tocTitle")}>
              <span className="eyebrow">{t("privacy.tocTitle")}</span>
              <ol>
                {sections.map((s) => {
                  const Icon = SECTION_ICONS[s.id] || LuFileText;
                  return (
                    <li key={s.id}>
                      <a
                        href={`#${s.id}`}
                        onClick={scrollTo(s.id)}
                        className={active === s.id ? "on" : ""}
                        aria-current={active === s.id ? "true" : undefined}
                      >
                        <i>
                          <Icon />
                        </i>
                        <span>{s.title}</span>
                      </a>
                    </li>
                  );
                })}
              </ol>
            </nav>
          </aside>

          {/* Разделы */}
          <article className="pol-body">
            {sections.map((s) => {
              const Icon = SECTION_ICONS[s.id] || LuFileText;
              return (
                <section className="pol-sec rv" id={s.id} key={s.id}>
                  <header className="pol-sec-head">
                    <i>
                      <Icon />
                    </i>
                    <div>
                      <span className="num">
                        {String(s.num).padStart(2, "0")}
                      </span>
                      <h2>{s.title}</h2>
                    </div>
                  </header>
                  {s.blocks.map((b, i) => (
                    <Block block={b} key={i} />
                  ))}
                </section>
              );
            })}

            <a
              href="#top"
              className="to-top"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            >
              <LuArrowUp />
              {t("privacy.backToTop")}
            </a>
          </article>
        </div>
      </section>
    </div>
  );
};

export default PrivacyClient;
