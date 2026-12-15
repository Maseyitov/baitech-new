"use client";
import { useAcademyText, useCourseText } from "../i18n";
import Watermark from "./Watermark";

export default function PathSection() {
  const T = useCourseText();
  // Этапы и блоки — из админки (скрытые там не приходят).
  // Встроенные тексты — только пока данных нет или бэк недоступен.
  const A = useAcademyText();
  const steps = A ? A.steps : T.path.steps;
  const blocks = A
    ? A.blocks
    : [
        { key: "format", title: T.path.formatTitle, items: T.path.format },
        { key: "benefits", title: T.path.getTitle, items: T.path.get },
      ];
  return (
    <section className="wm-host grey" id="path">
      <Watermark area="path" />
      <div className="wrap">
        <div className="head-c rv rv-blur">
          <span className="eyebrow">{T.path.eyebrow}</span>
          <h2>{T.path.title}</h2>
        </div>
        {steps.length > 0 && (
          <div
            className={`path-steps rv${steps.length === 1 ? " single" : ""}`}
            id="steps"
            // Колонок и длина линии — по числу этапов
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
        )}
        {blocks.length > 0 && (
          <div
            className="fr"
            id="format"
            // Блоков в ряд — сколько есть, но не больше трёх
            style={{
              marginTop: steps.length ? 72 : 0,
              "--n": Math.min(blocks.length, 3),
            }}
          >
            {blocks.map((block, i) => (
              <div
                className={`box rv${i % 2 ? " dark" : ""}`}
                key={block.key || i}
              >
                <h3>{block.title}</h3>
                <ul>
                  {block.items.map((x, j) => (
                    <li key={j}>{x}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
