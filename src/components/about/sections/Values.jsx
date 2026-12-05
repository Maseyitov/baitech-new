import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Reveal, cx, useReducedMotion } from "../hooks";
import img from "../images";
import { Doc, Lock, Shield, ShieldCheck, Star, Target } from "../icons";

const PANELS = [
  { img: img.partnersSub, pos: "center", Icon: Star },
  { img: img.valuesReliability, pos: "70% center", Icon: ShieldCheck },
  { img: img.valuesResponsibility, pos: "center", Icon: Lock },
];
const STEP_ICONS = [Shield, Doc, Target];
const list = (v) => (Array.isArray(v) ? v : []);

const Values = () => {
  const { t } = useTranslation();
  const v = (k, o) => t(`aboutCompany.values.${k}`, o);
  const reduced = useReducedMotion();

  const words = list(v("words", { returnObjects: true }));
  const panels = list(v("panels", { returnObjects: true }));
  const steps = list(v("steps", { returnObjects: true }));
  const wordsKey = words.join("|");

  const [typed, setTyped] = useState(words[0] || "");
  const [active, setActive] = useState(0);
  const manual = useRef(false);

  // печатающееся слово + синхронизация панелей
  useEffect(() => {
    const W = wordsKey.split("|");
    setTyped(W[0] || "");
    if (reduced || !W[0]) return;
    let wi = 0;
    let ci = W[0].length;
    let del = true;
    let timer;
    const step = () => {
      if (del) {
        ci--;
        setTyped(W[wi].slice(0, ci));
        if (ci === 0) {
          del = false;
          wi = (wi + 1) % W.length;
        }
        timer = setTimeout(step, ci === 0 ? 250 : 45);
      } else {
        ci++;
        setTyped(W[wi].slice(0, ci));
        if (ci === W[wi].length) {
          del = true;
          if (!manual.current) setActive(wi);
          timer = setTimeout(step, 2200);
        } else timer = setTimeout(step, 80);
      }
    };
    timer = setTimeout(step, 2500);
    return () => clearTimeout(timer);
  }, [wordsKey, reduced]);

  const pick = (i) => {
    manual.current = true;
    setActive(i);
  };

  return (
    <section className="ac-vals" id="values">
      <div className="ac-gridbg" />
      <svg className="ac-rings" viewBox="0 0 620 620" aria-hidden="true">
        <circle className="r1" cx="310" cy="310" r="300" />
        <circle className="r2" cx="310" cy="310" r="230" />
        <circle className="r3" cx="310" cy="310" r="160" />
        <circle cx="310" cy="310" r="90" />
      </svg>

      <div className="ac-wrap">
        <Reveal as="span" className="ac-eyebrow ac-rv">
          {v("eyebrow")}
        </Reveal>
        <Reveal as="h2" className="ac-vtitle ac-rv ac-d1">
          {v("titleBefore")}
          <br />
          <span className="ac-rot" aria-live="off">
            {typed}
          </span>
        </Reveal>

        <Reveal
          className="ac-vpanels ac-rv ac-d2"
          onMouseLeave={() => {
            manual.current = false;
          }}
        >
          {PANELS.map(({ img: src, pos, Icon }, i) => (
            <div
              key={i}
              className={cx("ac-vp", active === i && "on")}
              tabIndex={0}
              onMouseEnter={() => pick(i)}
              onFocus={() => pick(i)}
              onClick={() => pick(i)}
            >
              <Image
                src={src}
                alt=""
                fill
                sizes="(max-width: 1000px) 100vw, 60vw"
                style={{ objectPosition: pos }}
              />
              <span className="n">{String(i + 1).padStart(2, "0")}</span>
              <span className="vi">
                <Icon />
              </span>
              <span className="big">{String(i + 1).padStart(2, "0")}</span>
              <div className="body">
                <h3>{panels[i]}</h3>
                <div className="line" />
              </div>
            </div>
          ))}
        </Reveal>

        <Reveal className="ac-vflow ac-rv">
          <p>
            {v("textBefore")}
            <em>{v("textHighlight")}</em>
            {v("textAfter")}
          </p>
          <div className="ac-vsteps">
            <span className="fill" />
            {STEP_ICONS.map((Icon, i) => (
              <div className="ac-vs" key={i}>
                <i>
                  <Icon />
                </i>
                <small>{v("stepsPrefix")}</small>
                <b>{steps[i]}</b>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Values;
