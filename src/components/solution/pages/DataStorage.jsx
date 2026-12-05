"use client";
// /solution/infrastruktura/sistemy-obrabotki-i-hraneniya-dannyh  ←  ZIP: 17. Системы обработки и хранения данных
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgAi from "../../../../assets/png/solution/ai.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgSafecity from "../../../../assets/png/solution/safecity.jpg";
import imgSoft from "../../../../assets/png/solution/soft.png";
import imgStorage from "../../../../assets/png/solution/storage.png";
import imgSwitches from "../../../../assets/png/solution/switches.png";
import useSolutionT from "../useSolutionT";

export default function DataStorage() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c003"), href: "/solution#dir-4" },
          { label: T("common.c024") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--dc">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgSafecity.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("common.c024")}</h1>
              <p className="phero__sub">{T("dataStorage.s001")}</p>
              <div className="hero__cta">
                <a
                  className="btn btn--green"
                  href="https://wa.me/996558000222"
                  target="_blank"
                  rel="noopener"
                >
                  {T("common.c030")}
                </a>
              </div>
              <nav className="rel" aria-label={T("common.c139")}>
                <Link href="/solution/infrastruktura/seti-peredachi-dannyh">
                  {T("common.c022")}
                </Link>{" "}
                <Link href="/solution/infrastruktura/bshpd-i-rrl">
                  {T("common.c023")}
                </Link>{" "}
                <Link href="/solution/infrastruktura/sistemy-chasofikatsii">
                  {T("common.c025")}
                </Link>
              </nav>
            </div>
            <div className="phero__art" aria-hidden="true">
              <i />
              <i />
              <i />
              <s />
              <s />
              <s />
              <div className="phero__glass">
                <img src={imgStorage.src} alt="" />
              </div>
            </div>
          </div>
        </section>
        {/* ===== Торговая марка ===== */}
        <section className="brandbar">
          <div className="wrap">
            <div className="brand rv">
              <span className="brand__ring" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
              <p>{T("common.c083")}</p>
            </div>
          </div>
        </section>
        {/* ===== Что делаем ===== */}
        <section className="biz">
          <div className="wrap">
            <div className="biz__grid biz__grid--2">
              <article className="gcard rv">
                <em>01</em>
                <h3>{T("dataStorage.s002")}</h3>
                <p>{T("dataStorage.s003")}</p>
              </article>
              <article className="gcard rv">
                <em>02</em>
                <h3>{T("dataStorage.s004")}</h3>
                <p>{T("dataStorage.s005")}</p>
              </article>
              <article className="gcard rv">
                <em>03</em>
                <h3>{T("dataStorage.s006")}</h3>
                <p>{T("dataStorage.s007")}</p>
              </article>
              <article className="gcard rv">
                <em>04</em>
                <h3>{T("dataStorage.s008")}</h3>
                <p>{T("dataStorage.s009")}</p>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Решения ===== */}
        <section className="cond comp">
          <div className="wrap">
            <h3 className="rv">{T("dataStorage.s010")}</h3>
            <p className="cond__lead rv">{T("dataStorage.s011")}</p>
            <div className="comp__grid comp__grid--5">
              <article className="comp__card rv">
                <em>01</em>
                <div className="comp__stage">
                  <img src={imgStorage.src} alt="" loading="lazy" />
                  <img src={imgAi.src} alt="" loading="lazy" />
                </div>
                <h4>{T("dataStorage.s012")}</h4>
                <p className="comp__note">{T("dataStorage.s013")}</p>
                <ul>
                  <li>{T("dataStorage.s014")}</li>
                  <li>{T("dataStorage.s015")}</li>
                  <li>{T("dataStorage.s016")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>02</em>
                <div className="comp__stage">
                  <img src={imgAi.src} alt="" loading="lazy" />
                </div>
                <h4>{T("dataStorage.s017")}</h4>
                <p className="comp__note">{T("dataStorage.s018")}</p>
              </article>
              <article className="comp__card rv">
                <em>03</em>
                <div className="comp__stage">
                  <img src={imgStorage.src} alt="" loading="lazy" />
                </div>
                <h4>{T("dataStorage.s019")}</h4>
                <p className="comp__note">{T("dataStorage.s020")}</p>
              </article>
              <article className="comp__card rv">
                <em>04</em>
                <div className="comp__stage">
                  <img src={imgSwitches.src} alt="" loading="lazy" />
                </div>
                <h4>{T("dataStorage.s021")}</h4>
                <p className="comp__note">{T("dataStorage.s022")}</p>
              </article>
              <article className="comp__card rv">
                <em>05</em>
                <div className="comp__stage">
                  <img src={imgSoft.src} alt="" loading="lazy" />
                </div>
                <h4>{T("common.c078")}</h4>
                <p className="comp__note">{T("dataStorage.s023")}</p>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Призыв ===== */}
        <section className="cta" id="calc">
          <div className="cta__bg" aria-hidden="true">
            <img src={imgPlant.src} alt="" loading="lazy" data-par="" />
          </div>
          <div className="wrap cta__in">
            <h2 className="rv">{T("common.c079")}</h2>
            <p className="rv">{T("common.c080")}</p>
            <div className="hero__cta rv">
              <a
                className="btn btn--green"
                href="https://wa.me/996558000222"
                target="_blank"
                rel="noopener"
              >
                WhatsApp
              </a>{" "}
              <a className="btn btn--ghost" href="tel:+996558000222">
                +996 558 000 222
              </a>
            </div>
          </div>
        </section>
        <div
          className="lb"
          id="lb"
          role="dialog"
          aria-modal="true"
          aria-label={T("common.c081")}
        >
          <button type="button" aria-label={T("common.c082")}>
            ×
          </button>
          <div>
            <img alt="" />
            <p />
          </div>
        </div>
      </SolutionShell>
    </>
  );
}
