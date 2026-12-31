"use client";
// Блоки страниц «Видеонаблюдение», «Камеры» и «Hikvision».
// Оформление общее со страницей «О компании» (классы ac-), своё — классы ld-.
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { ArrowRight, Plus } from "lucide-react";
import Breadcrumb from "@/components/product/ui/Breadcrumb/Breadcrumb.jsx";
import Card from "@/components/ui/card/Card";
import { Reveal, cx } from "@/components/about/hooks";
import { manrope } from "@/components/about/font";
import { pick, toRu, tx } from "@/lib/tx";
import "@/components/about/AboutCompany.scss";
import "./Landing.scss";

const DELAY = ["", "ac-d1", "ac-d2", "ac-d3"];

// Тексты приходят на трёх языках (tx), блок показывает язык посетителя
function usePick() {
  const { i18n } = useTranslation();
  return (value) => pick(value, i18n.language);
}

// Ссылка на сайт — через Link, WhatsApp — в новой вкладке, телефон — обычная
function Anchor({ href, ...rest }) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  if (href.startsWith("http"))
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />
    );
  return <a href={href} {...rest} />;
}

function Buttons({ items }) {
  const p = usePick();
  return (
    <div className="ac-cta">
      {items.map(({ label, href }, i) => (
        <Anchor
          key={i}
          href={p(href)}
          className={cx("ac-btn", i ? "ac-btn-ghost" : "ld-btn")}
        >
          {p(label)}
        </Anchor>
      ))}
    </div>
  );
}

function Head({ eyebrow, title, text }) {
  const p = usePick();
  return (
    <Reveal className="ac-head ac-rv">
      <span className="ac-eyebrow">{p(eyebrow)}</span>
      <h2>{p(title)}</h2>
      {text ? <p>{p(text)}</p> : null}
    </Reveal>
  );
}

export function Landing({ crumbs, children }) {
  const p = usePick();
  const path = [
    { label: tx("Главная", "Home", "Башкы бет"), path: "/" },
    ...crumbs,
  ];
  return (
    <>
      <div className="ac-crumbs-bar">
        <Breadcrumb items={path.map((c) => ({ ...c, label: p(c.label) }))} />
      </div>
      <div className={`about-company ld ${manrope.variable}`}>{children}</div>
    </>
  );
}

// shade — фон под текстом темнее: для светлых фото
export function Hero({
  title,
  accent,
  lead,
  image,
  position,
  shade = false,
  buttons,
}) {
  const p = usePick();
  return (
    <section className={shade ? "ac-hero ld-shade" : "ac-hero"}>
      <div className="ac-hero-bg">
        <Image
          src={image}
          alt=""
          fill
          priority
          sizes="100vw"
          style={position ? { objectPosition: position } : undefined}
        />
      </div>
      <span className="ac-scan" aria-hidden="true" />
      <span className="ac-dots" aria-hidden="true" />
      <span className="ac-rec" aria-hidden="true">
        <i /> REC
      </span>
      <div className="ac-wrap">
        <h1 className="ac-rv ac-d1 in">
          <span className="w">{p(title)}</span>{" "}
          <span className="g">{p(accent)}</span>
        </h1>
        <p className="ac-lead ac-rv ac-d2 in">{p(lead)}</p>
        <div className="ac-rv ac-d3 in">
          <Buttons items={buttons} />
        </div>
      </div>
    </section>
  );
}

export function Stats({ items }) {
  const p = usePick();
  return (
    <section className="ac-stats">
      <div className="ac-wrap">
        <div className="ac-stats-grid">
          {items.map(({ icon, value, text }, i) => (
            <Reveal key={toRu(text)} className={`ac-stat ac-rv ${DELAY[i]}`}>
              <i className="ac-sico">{icon}</i>
              <b>{p(value)}</b>
              <span>{p(text)}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// items: { image, fit: "white" | "dark" (нет — фото на всю карточку), icon, title, text, price, note, href, link }
export function Cards({ eyebrow, title, text, items, footnote }) {
  const p = usePick();
  return (
    <section className="ac-block alt">
      <div className="ac-wrap">
        <Head eyebrow={eyebrow} title={title} text={text} />
        <div className="ac-cards">
          {items.map((c, i) => (
            <Reveal
              key={toRu(c.title)}
              as={Anchor}
              href={p(c.href)}
              className={`ac-card ac-rv ${DELAY[i % 3]}`}
            >
              <span className="ac-num">{String(i + 1).padStart(2, "0")}</span>
              <div className={cx("ac-cimg", c.fit && `ld-${c.fit}`)}>
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px"
                />
              </div>
              <div className="ac-ico">{c.icon}</div>
              <h3>{p(c.title)}</h3>
              <p className="ld-text">{p(c.text)}</p>
              {c.price ? <p className="ld-price">{p(c.price)}</p> : null}
              {c.note ? <p className="ld-small">{p(c.note)}</p> : null}
              <span className="ac-card-link">
                {p(c.link)}
                <ArrowRight />
              </span>
            </Reveal>
          ))}
        </div>
        {footnote ? <p className="ld-foot">{p(footnote)}</p> : null}
      </div>
    </section>
  );
}

export function Steps({ eyebrow, title, text, items }) {
  const p = usePick();
  return (
    <section className="ac-block ld-deep">
      <div className="ac-wrap">
        <Head eyebrow={eyebrow} title={title} text={text} />
        <ol className="ld-steps">
          {items.map(({ icon, title: name, text: about }, i) => (
            <Reveal
              key={toRu(name)}
              as="li"
              className={`ld-step ac-rv ${DELAY[i]}`}
            >
              <em aria-hidden="true">{String(i + 1).padStart(2, "0")}</em>
              <i>{icon}</i>
              <h3>{p(name)}</h3>
              <p>{p(about)}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Строки «название — значение» слева и два фото справа
export function Rows({ eyebrow, title, rows, total, note, main, sub }) {
  const p = usePick();
  return (
    <section className="ac-block">
      <div className="ac-wrap ac-split">
        <Reveal className="ac-rv">
          <span className="ac-eyebrow">{p(eyebrow)}</span>
          <h2>{p(title)}</h2>
          <dl className="ld-rows">
            {rows.map(([name, value]) => (
              <div key={toRu(name)}>
                <dt>{p(name)}</dt>
                <dd>{p(value)}</dd>
              </div>
            ))}
            {total ? (
              <div className="ld-total">
                <dt>
                  {p(total.title)}
                  <small>{p(total.text)}</small>
                </dt>
                <dd>{p(total.value)}</dd>
              </div>
            ) : null}
          </dl>
          {note ? <div className="ac-note">{p(note)}</div> : null}
        </Reveal>
        <Reveal className="ac-collage ac-rv ac-d1">
          <div className="ac-dotsdeco" />
          <div className="ac-ph main">
            <Image
              src={main.image}
              alt={p(main.alt)}
              fill
              sizes="(max-width: 1000px) 90vw, 520px"
            />
          </div>
          <div className="ac-ph sub">
            <Image
              src={sub.image}
              alt={p(sub.alt)}
              fill
              sizes="(max-width: 1000px) 45vw, 280px"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function Products({ eyebrow, title, items, href, link }) {
  const p = usePick();
  if (!items.length) return null;
  return (
    <section className="ac-block ld-deep">
      <div className="ac-wrap">
        <Head eyebrow={eyebrow} title={title} />
        <div className="ld-products">
          {items.map((product, i) => (
            <Reveal key={product.id} className={`ac-rv ${DELAY[i % 4]}`}>
              <Card product={product} />
            </Reveal>
          ))}
        </div>
        <Link href={href} className="ac-btn ac-btn-ghost ld-all">
          {p(link)}
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export function Faq({ title, items }) {
  const p = usePick();
  const [open, setOpen] = useState([0]);
  const toggle = (i) =>
    setOpen((prev) =>
      prev.includes(i) ? prev.filter((k) => k !== i) : [...prev, i],
    );
  return (
    <section className="ac-block ld-faq">
      <div className="ac-wrap">
        <Head eyebrow={tx("Вопросы", "Questions", "Суроолор")} title={title} />
        {items.map(({ q, a }, i) => {
          const isOpen = open.includes(i);
          return (
            <Reveal
              key={toRu(q)}
              className={cx("ld-q ac-rv", isOpen && "open")}
            >
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => toggle(i)}
                >
                  {p(q)}
                  <span>
                    <Plus size={18} />
                  </span>
                </button>
              </h3>
              <div className="ld-a" id={`faq-${i}`}>
                <div>
                  <p>{p(a)}</p>
                </div>
              </div>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}

export function Cta({ title, text, image, buttons }) {
  const p = usePick();
  return (
    <section className="ld-cta">
      <Image src={image} alt="" fill sizes="100vw" />
      <Reveal className="ac-wrap ac-rv">
        <h2>{p(title)}</h2>
        <p>{p(text)}</p>
        <Buttons items={buttons} />
      </Reveal>
    </section>
  );
}
