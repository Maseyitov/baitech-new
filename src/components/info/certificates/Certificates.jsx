"use client";

import React, { useEffect, useRef, useState } from "react";
import "./Certificates.scss";
import { useTranslation } from "react-i18next";
import Image from "next/image";
import { LuZoomIn, LuGraduationCap, LuCopy, LuX } from "react-icons/lu";
import { FaWhatsapp } from "react-icons/fa";
import { useCertificat } from "@/lib/certificates/hooks/hooks";
import Breadcrumb from "../../product/ui/Breadcrumb/Breadcrumb.jsx";

const WHATSAPP_URL = "https://wa.me/996558000222";

/* Короткие подписи из дизайна (их нет в JSON, поэтому лежат здесь) */
const LABELS = {
  ru: {
    eyebrow: "Документы",
    tabs: { all: "Все", cert: "Сертификаты", lic: "Лицензии" },
    badge: { cert: "Сертификат", lic: "Лицензия" },
    request: "Запросить копии",
    empty: "Документы пока не добавлены",
    close: "Закрыть",
  },
  ky: {
    eyebrow: "Документтер",
    tabs: { all: "Баары", cert: "Сертификаттар", lic: "Лицензиялар" },
    badge: { cert: "Сертификат", lic: "Лицензия" },
    request: "Көчүрмөлөрүн суроо",
    empty: "Документтер азырынча кошула элек",
    close: "Жабуу",
  },
  en: {
    eyebrow: "Documents",
    tabs: { all: "All", cert: "Certificates", lic: "Licenses" },
    badge: { cert: "Certificate", lic: "License" },
    request: "Request copies",
    empty: "No documents yet",
    close: "Close",
  },
};

const getLabels = (lang = "ru") => {
  const l = lang.toLowerCase();
  if (l.startsWith("ky") || l.startsWith("kg")) return LABELS.ky;
  if (l.startsWith("en")) return LABELS.en;
  return LABELS.ru;
};

// Лицензия или сертификат — определяем по названию / описанию из API
const getKind = (card) =>
  /лиценз|licen/i.test(`${card.title ?? ""} ${card.description ?? ""}`)
    ? "lic"
    : "cert";

// Заголовок: два последних слова — зелёным с новой строки
const splitTitle = (title) => {
  const words = title.split(" ");
  if (words.length < 3) return [title, ""];
  return [words.slice(0, -2).join(" "), words.slice(-2).join(" ")];
};

// Заглушка, если у документа нет картинки
const DocPlaceholder = () => (
  <div className="ph" aria-hidden="true">
    <svg viewBox="0 0 120 150">
      <rect x="8" y="6" width="104" height="138" rx="6" />
      <path d="M26 34h68M26 48h68M26 62h46" />
      <circle cx="60" cy="102" r="18" />
      <path d="M52 118l-4 22 12-7 12 7-4-22" />
      <path d="M52 102l6 6 10-10" />
    </svg>
  </div>
);

const CLOSING_ICONS = [<LuGraduationCap key="study" />, <LuCopy key="copy" />];

const Certificates = ({ initialData }) => {
  const { t, i18n } = useTranslation();
  const { data, isLoading } = useCertificat(initialData);
  const [lightboxImage, setLightboxImage] = useState(null);
  const [filter, setFilter] = useState("all");
  const [failed, setFailed] = useState(() => new Set());
  const rootRef = useRef(null);
  const progressRef = useRef(null);
  const labels = getLabels(i18n.language);

  const certificates = (data ?? []).map((card, index) => ({
    ...card,
    key: card.id ?? index,
    kind: getKind(card),
    imageSrc: failed.has(card.existing_images?.[0]?.image)
      ? null
      : card.existing_images?.[0]?.image,
    alt: card.title || `certificate-${index + 1}`,
  }));

  const counts = {
    all: certificates.length,
    cert: certificates.filter((c) => c.kind === "cert").length,
    lic: certificates.filter((c) => c.kind === "lic").length,
  };
  // вкладки показываем, только если есть и сертификаты, и лицензии
  const showTabs = counts.cert > 0 && counts.lic > 0;
  const visible = certificates.filter(
    (c) => filter === "all" || c.kind === filter,
  );

  const footer = (() => {
    const v = t("certificates.footer", { returnObjects: true });
    return Array.isArray(v) ? v : [];
  })();

  const [titleStart, titleAccent] = splitTitle(t("certificates.title"));

  const openLightbox = (card) => {
    if (card.imageSrc) setLightboxImage({ src: card.imageSrc, alt: card.alt });
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const revealEls = root.querySelectorAll(".rv:not(.in)");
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
  }, [isLoading]);

  /* Лайтбокс: закрытие по Esc и блокировка прокрутки страницы */
  useEffect(() => {
    if (!lightboxImage) return;
    const onKey = (e) => e.key === "Escape" && setLightboxImage(null);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxImage]);

  return (
    <section className="certificates-page" ref={rootRef}>
      <div className="progress" ref={progressRef} />

      {/* Хлебные крошки (как на странице «О компании») */}
      <div className="page-crumbs">
        <div className="wrap">
          <Breadcrumb
            items={[
              { label: t("certificates.breadcrumbs.home"), path: "/" },
              { label: t("certificates.breadcrumbs.current"), path: "" },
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
            <p className="lead rv d2">{t("certificates.description")}</p>
          </div>

          <div className="shieldwrap rv d2" aria-hidden="true">
            <svg className="rings" viewBox="0 0 400 400">
              <circle className="r1" cx="200" cy="200" r="190" />
              <circle className="r2" cx="200" cy="200" r="150" />
              <circle className="r3" cx="200" cy="200" r="112" />
            </svg>
            <svg className="shield" viewBox="0 0 120 150">
              <defs>
                <linearGradient
                  id="cert-medal-grad"
                  x1="0"
                  y1="0"
                  x2="1"
                  y2="1"
                >
                  <stop offset="0" stopColor="#2FD07F" />
                  <stop offset="1" stopColor="#038D4B" />
                </linearGradient>
              </defs>
              <path className="rib" d="M42 92 30 140l18-10 10 18 8-44" />
              <path className="rib" d="M78 92l12 48-18-10-10 18-8-44" />
              <circle
                className="sfill"
                fill="url(#cert-medal-grad)"
                cx="60"
                cy="62"
                r="46"
              />
              <circle className="sline" cx="60" cy="62" r="46" />
              <circle className="inner" cx="60" cy="62" r="34" />
              <path
                className="star"
                d="M60 40l6.5 13.2 14.5 2.1-10.5 10.2 2.5 14.5L60 73.2 47 80l2.5-14.5L39 55.3l14.5-2.1z"
              />
            </svg>
            <span className="ping p1" />
            <span className="ping p2" />
          </div>
        </div>
      </div>

      <div className="cert-main">
        <div className="wrap">
          <div className="dhead rv">
            <div>
              <span className="eyebrow">{labels.eyebrow}</span>
              <h2>{t("certificates.subtitle")}</h2>
            </div>

            {showTabs && (
              <div className="tabs" role="tablist">
                {["all", "cert", "lic"].map((f) => (
                  <button
                    key={f}
                    type="button"
                    role="tab"
                    aria-selected={filter === f}
                    className={filter === f ? "on" : ""}
                    onClick={() => setFilter(f)}
                  >
                    {labels.tabs[f]} <b>{counts[f]}</b>
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="cgrid">
            {isLoading &&
              Array.from({ length: 6 }, (_, i) => (
                <div className="cf skeleton" key={`sk-${i}`}>
                  <div className="frame" />
                  <div className="line" />
                </div>
              ))}

            {!isLoading && visible.length === 0 && (
              <p className="empty">{labels.empty}</p>
            )}

            {!isLoading &&
              visible.map((card, i) => (
                <figure
                  // key с фильтром — при смене вкладки карточки появляются заново
                  key={`${filter}-${card.key}`}
                  className={`cf ${card.kind} ${card.imageSrc ? "" : "noimg"}`}
                  style={{ animationDelay: `${Math.min(i, 8) * 0.06}s` }}
                  tabIndex={card.imageSrc ? 0 : -1}
                  onClick={() => openLightbox(card)}
                  onKeyDown={(e) => e.key === "Enter" && openLightbox(card)}
                >
                  <div className="frame">
                    <DocPlaceholder />
                    {card.imageSrc && (
                      <>
                        <Image
                          src={card.imageSrc}
                          alt={card.alt}
                          fill
                          sizes="(max-width: 640px) 50vw, (max-width: 1000px) 33vw, 220px"
                          onError={() =>
                            setFailed((prev) => new Set(prev).add(card.imageSrc))
                          }
                        />
                        <span className="zoom">
                          <LuZoomIn />
                        </span>
                      </>
                    )}
                  </div>
                  <figcaption>
                    <span className={`badge ${card.kind}`}>
                      {labels.badge[card.kind]}
                    </span>
                    {card.title && <h3>{card.title}</h3>}
                    {card.description && <p>{card.description}</p>}
                  </figcaption>
                </figure>
              ))}
          </div>

          <div className="closing rv">
            <div className="cl2">
              {footer.map((paragraph, i) => (
                <div key={i}>
                  <i>{CLOSING_ICONS[i] || CLOSING_ICONS[0]}</i>
                  <p>{paragraph}</p>
                </div>
              ))}
            </div>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-white"
            >
              <FaWhatsapp />
              {labels.request}
            </a>
          </div>
        </div>
      </div>

      {lightboxImage && (
        <div
          className="cert-lightbox"
          onClick={() => setLightboxImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            className="cert-lightbox-close"
            onClick={() => setLightboxImage(null)}
            aria-label={labels.close}
          >
            <LuX />
          </button>
          <img
            src={lightboxImage.src}
            alt={lightboxImage.alt}
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </section>
  );
};

export default Certificates;
