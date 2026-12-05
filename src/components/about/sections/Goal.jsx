import { useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { Reveal, cx, useReducedMotion } from "../hooks";
import GoalNetwork from "./GoalNetwork";

const words = (s) => s.split(/(\s+)/);
const countWords = (s) => words(s).filter((w) => w.trim()).length;

const Goal = () => {
  const { t } = useTranslation();
  const reduced = useReducedMotion();
  const ref = useRef(null);
  const [lit, setLit] = useState(0);

  const before = t("aboutCompany.goalBefore");
  const highlight = t("aboutCompany.goalHighlight");
  const after = t("aboutCompany.goalAfter");
  const total = countWords(before) + countWords(highlight) + countWords(after);

  // слова «загораются» по мере прокрутки
  useEffect(() => {
    if (reduced) return;
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const calc = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const p = Math.min(
        Math.max((window.innerHeight * 0.85 - r.top) / (r.height * 0.9), 0),
        1,
      );
      setLit(Math.round(p * total));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(calc);
    };
    calc();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [total, reduced]);

  let idx = 0;
  const render = (text) =>
    words(text).map((w, k) => {
      if (!w.trim()) return w;
      const i = idx++;
      return (
        <span key={k} className={cx("ac-wd", (reduced || i < lit) && "lit")}>
          {w}
        </span>
      );
    });

  return (
    <section className="ac-goal" id="goal" ref={ref}>
      <div className="ac-goal-glow" aria-hidden="true">
        <span className="b1" />
        <span className="b2" />
        <span className="b3" />
      </div>
      <div className="ac-goal-bg">
        <GoalNetwork />
      </div>
      <div className="ac-goal-radar" aria-hidden="true">
        <span className="sweep" />
      </div>
      <div className="ac-wrap">
        <Reveal as="span" className="ac-eyebrow ac-rv">
          {t("aboutCompany.goalEyebrow")}
        </Reveal>
        <Reveal as="blockquote" className="ac-rv ac-d1">
          {render(before)}
          <strong>{render(highlight)}</strong>
          {render(after)}
        </Reveal>
      </div>
    </section>
  );
};

export default Goal;
