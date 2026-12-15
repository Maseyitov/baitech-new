"use client";
import { useAcademyText, useCourseText } from "../i18n";
import Watermark from "./Watermark";

export default function PathSection() {
  const T = useCourseText();
  // Этапы и блоки — из админки; пока их нет, встроенные тексты
  const A = useAcademyText();
  const steps = A?.steps.length ? A.steps : T.path.steps;
  const format = A?.format.length ? A.format : T.path.format;
  const formatTitle = (A?.format.length && A.formatTitle) || T.path.formatTitle;
  const get = A?.get.length ? A.get : T.path.get;
  const getTitle = (A?.get.length && A.getTitle) || T.path.getTitle;
  return (
    <section className="wm-host grey" id="path">
      <Watermark area="path" />
      <div className="wrap">
        <div className="head-c rv rv-blur">
          <span className="eyebrow">{T.path.eyebrow}</span>
          <h2>{T.path.title}</h2>
        </div>
        <div
          className={`path-steps rv${steps.length === 1 ? " single" : ""}`}
          id="steps"
          // Колонок и длина линии — по числу этапов (скрытые в админке не приходят)
          style={{ "--n": steps.length }}
        >
          {steps.map(([h, p], i) => (
            <div className="ps" key={i}>
              <span className="n">{i + 1}</span>
              <h3>{h}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
        <div className="fr" id="format" style={{ marginTop: 72 }}>
          <div className="box rv">
            <h3>{formatTitle}</h3>
            <ul>
              {format.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>
          <div className="box dark rv">
            <h3>{getTitle}</h3>
            <ul>
              {get.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
