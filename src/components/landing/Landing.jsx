"use client";
// Блоки страниц «Видеонаблюдение», «Камеры» и «Hikvision».
// Оформление общее со страницей «О компании» (классы ac-), своё — классы ld-.
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";
import Breadcrumb from "@/components/product/ui/Breadcrumb/Breadcrumb.jsx";
import Card from "@/components/ui/card/Card";
import { Reveal, cx } from "@/components/about/hooks";
import { manrope } from "@/components/about/font";
import "@/components/about/AboutCompany.scss";
import "./Landing.scss";

const DELAY = ["", "ac-d1", "ac-d2", "ac-d3"];

// Ссылка на сайт — через Link, WhatsApp — в новой вкладке, телефон — обычная
function Anchor({ href, ...rest }) {
  if (href.startsWith("/")) return <Link href={href} {...rest} />;
  if (href.startsWith("http"))
    return <a href={href} target="_blank" rel="noopener noreferrer" {...rest} />;
  return <a href={href} {...rest} />;
}

function Buttons({ items }) {
  return (
    <div className="ac-cta">
      {items.map(({ label, href }, i) => (
        <Anchor
          key={href}
          href={href}
          className={cx("ac-btn", i ? "ac-btn-ghost" : "ld-btn")}
        >
          {label}
        </Anchor>
      ))}
    </div>
  );
}

function Head({ eyebrow, title, text }) {
  return (
    <Reveal className="ac-head ac-rv">
      <span className="ac-eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text ? <p>{text}</p> : null}
    </Reveal>
  );
}

export function Landing({ crumbs, children }) {
  return (
    <>
      <div className="ac-crumbs-bar">
        <Breadcrumb items={[{ label: "Главная", path: "/" }, ...crumbs]} />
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
          <span className="w">{title}</span> <span className="g">{accent}</span>
        </h1>
        <p className="ac-lead ac-rv ac-d2 in">{lead}</p>
        <div className="ac-rv ac-d3 in">
          <Buttons items={buttons} />
        </div>
      </div>
    </section>
  );
}

export function Stats({ items }) {
  return (
    <section className="ac-stats">
      <div className="ac-wrap">
        <div className="ac-stats-grid">
          {items.map(({ icon, value, text }, i) => (
            <Reveal key={text} className={`ac-stat ac-rv ${DELAY[i]}`}>
              <i className="ac-sico">{icon}</i>
              <b>{value}</b>
              <span>{text}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// items: { image, fit: "white" | "dark" (нет — фото на всю карточку), icon, title, text, price, note, href, link }
export function Cards({ eyebrow, title, text, items, footnote }) {
  return (
    <section className="ac-block alt">
      <div className="ac-wrap">
        <Head eyebrow={eyebrow} title={title} text={text} />
        <div className="ac-cards">
          {items.map((c, i) => (
            <Reveal
              key={c.title}
              as={Anchor}
              href={c.href}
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
              <h3>{c.title}</h3>
              <p className="ld-text">{c.text}</p>
              {c.price ? <p className="ld-price">{c.price}</p> : null}
              {c.note ? <p className="ld-small">{c.note}</p> : null}
              <span className="ac-card-link">
                {c.link}
                <ArrowRight />
              </span>
            </Reveal>
          ))}
        </div>
        {footnote ? <p className="ld-foot">{footnote}</p> : null}
      </div>
    </section>
  );
}

export function Steps({ eyebrow, title, text, items }) {
  return (
    <section className="ac-block ld-deep">
      <div className="ac-wrap">
        <Head eyebrow={eyebrow} title={title} text={text} />
        <ol className="ld-steps">
          {items.map(({ icon, title: name, text: about }, i) => (
            <Reveal key={name} as="li" className={`ld-step ac-rv ${DELAY[i]}`}>
              <em aria-hidden="true">{String(i + 1).padStart(2, "0")}</em>
              <i>{icon}</i>
              <h3>{name}</h3>
              <p>{about}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}

// Строки «название — значение» слева и два фото справа
export function Rows({ eyebrow, title, rows, total, note, main, sub }) {
  return (
    <section className="ac-block">
      <div className="ac-wrap ac-split">
        <Reveal className="ac-rv">
          <span className="ac-eyebrow">{eyebrow}</span>
          <h2>{title}</h2>
          <dl className="ld-rows">
            {rows.map(([name, value]) => (
              <div key={name}>
                <dt>{name}</dt>
                <dd>{value}</dd>
              </div>
            ))}
            {total ? (
              <div className="ld-total">
                <dt>
                  {total.title}
                  <small>{total.text}</small>
                </dt>
                <dd>{total.value}</dd>
              </div>
            ) : null}
          </dl>
          {note ? <div className="ac-note">{note}</div> : null}
        </Reveal>
        <Reveal className="ac-collage ac-rv ac-d1">
          <div className="ac-dotsdeco" />
          <div className="ac-ph main">
            <Image
              src={main.image}
              alt={main.alt}
              fill
              sizes="(max-width: 1000px) 90vw, 520px"
            />
          </div>
          <div className="ac-ph sub">
            <Image
              src={sub.image}
              alt={sub.alt}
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
          {link}
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

export function Faq({ title, items }) {
  const [open, setOpen] = useState([0]);
  const toggle = (i) =>
    setOpen((prev) =>
      prev.includes(i) ? prev.filter((k) => k !== i) : [...prev, i],
    );
  return (
    <section className="ac-block ld-faq">
      <div className="ac-wrap">
        <Head eyebrow="Вопросы" title={title} />
        {items.map(({ q, a }, i) => {
          const isOpen = open.includes(i);
          return (
            <Reveal key={q} className={cx("ld-q ac-rv", isOpen && "open")}>
              <h3>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  onClick={() => toggle(i)}
                >
                  {q}
                  <span>
                    <Plus size={18} />
                  </span>
                </button>
              </h3>
              <div className="ld-a" id={`faq-${i}`}>
                <div>
                  <p>{a}</p>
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
  return (
    <section className="ld-cta">
      <Image src={image} alt="" fill sizes="100vw" />
      <Reveal className="ac-wrap ac-rv">
        <h2>{title}</h2>
        <p>{text}</p>
        <Buttons items={buttons} />
      </Reveal>
    </section>
  );
}
