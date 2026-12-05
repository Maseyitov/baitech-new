"use client";
// /solution/infrastruktura/sistemy-chasofikatsii  ←  ZIP: 18. Системы часофикации
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgBridge from "../../../../assets/png/solution/bridge.png";
import imgCyber from "../../../../assets/png/solution/cyber.png";
import imgD2 from "../../../../assets/png/solution/d-2.jpg";
import imgPUps from "../../../../assets/png/solution/p-ups.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgSwitches from "../../../../assets/png/solution/switches.png";
import useSolutionT from "../useSolutionT";

export default function TimeSync() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c003"), href: "/solution#dir-4" },
          { label: T("common.c025") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--clock">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgD2.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("common.c025")}</h1>
              <p className="phero__sub">{T("timeSync.s001")}</p>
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
                <Link href="/solution/infrastruktura/sistemy-obrabotki-i-hraneniya-dannyh">
                  {T("common.c024")}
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
              <div className="phero__glass clock">
                <b style={{ "--r": "0deg" }} />
                <b style={{ "--r": "30deg" }} />
                <b style={{ "--r": "60deg" }} />
                <b style={{ "--r": "90deg" }} />
                <b style={{ "--r": "120deg" }} />
                <b style={{ "--r": "150deg" }} />
                <b style={{ "--r": "180deg" }} />
                <b style={{ "--r": "210deg" }} />
                <b style={{ "--r": "240deg" }} />
                <b style={{ "--r": "270deg" }} />
                <b style={{ "--r": "300deg" }} />
                <b style={{ "--r": "330deg" }} />
                <u className="h" />
                <u className="m" />
                <u className="sec" />
                <q />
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
                <h3>{T("timeSync.s002")}</h3>
                <p>{T("timeSync.s003")}</p>
              </article>
              <article className="gcard rv">
                <em>02</em>
                <h3>{T("timeSync.s004")}</h3>
                <p>{T("timeSync.s005")}</p>
              </article>
              <article className="gcard rv">
                <em>03</em>
                <h3>{T("timeSync.s006")}</h3>
                <p>{T("timeSync.s007")}</p>
              </article>
              <article className="gcard rv">
                <em>04</em>
                <h3>{T("timeSync.s008")}</h3>
                <p>{T("timeSync.s009")}</p>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Синхронизация ===== */}
        <section className="cond">
          <div className="wrap">
            <h3 className="rv">{T("timeSync.s010")}</h3>
            <div className="cond__grid cond__grid--4 cond__grid--mt">
              <div className="cond__card cond--ring rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgPUps.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <p>{T("timeSync.s011")}</p>
              </div>
              <div className="cond__card cond--rec rv">
                <div className="cond__fx" aria-hidden="true">
                  <u>
                    <i
                      style={{ "--h": "0.25", "--t": "0.50s", "--dl": "0.0s" }}
                    />
                    <i
                      style={{ "--h": "0.39", "--t": "0.76s", "--dl": "-0.3s" }}
                    />
                    <i
                      style={{ "--h": "0.52", "--t": "1.02s", "--dl": "-0.6s" }}
                    />
                    <i
                      style={{ "--h": "0.66", "--t": "0.63s", "--dl": "-0.9s" }}
                    />
                    <i
                      style={{ "--h": "0.80", "--t": "0.89s", "--dl": "-0.2s" }}
                    />
                    <i
                      style={{ "--h": "0.93", "--t": "0.50s", "--dl": "-0.5s" }}
                    />
                    <i
                      style={{ "--h": "0.30", "--t": "0.76s", "--dl": "-0.8s" }}
                    />
                    <i
                      style={{ "--h": "0.43", "--t": "1.02s", "--dl": "-0.1s" }}
                    />
                    <i
                      style={{ "--h": "0.57", "--t": "0.63s", "--dl": "-0.4s" }}
                    />
                    <i
                      style={{ "--h": "0.70", "--t": "0.89s", "--dl": "-0.7s" }}
                    />
                    <i
                      style={{ "--h": "0.84", "--t": "0.50s", "--dl": "0.0s" }}
                    />
                    <i
                      style={{ "--h": "0.98", "--t": "0.76s", "--dl": "-0.3s" }}
                    />
                    <i
                      style={{ "--h": "0.34", "--t": "1.02s", "--dl": "-0.6s" }}
                    />
                    <i
                      style={{ "--h": "0.48", "--t": "0.63s", "--dl": "-0.9s" }}
                    />
                    <i
                      style={{ "--h": "0.61", "--t": "0.89s", "--dl": "-0.2s" }}
                    />
                    <i
                      style={{ "--h": "0.75", "--t": "0.50s", "--dl": "-0.5s" }}
                    />
                    <i
                      style={{ "--h": "0.89", "--t": "0.76s", "--dl": "-0.8s" }}
                    />
                    <i
                      style={{ "--h": "0.25", "--t": "1.02s", "--dl": "-0.1s" }}
                    />
                    <i
                      style={{ "--h": "0.39", "--t": "0.63s", "--dl": "-0.4s" }}
                    />
                    <i
                      style={{ "--h": "0.52", "--t": "0.89s", "--dl": "-0.7s" }}
                    />
                    <i
                      style={{ "--h": "0.66", "--t": "0.50s", "--dl": "0.0s" }}
                    />
                    <i
                      style={{ "--h": "0.80", "--t": "0.76s", "--dl": "-0.3s" }}
                    />
                    <i
                      style={{ "--h": "0.93", "--t": "1.02s", "--dl": "-0.6s" }}
                    />
                    <i
                      style={{ "--h": "0.30", "--t": "0.63s", "--dl": "-0.9s" }}
                    />
                    <i
                      style={{ "--h": "0.43", "--t": "0.89s", "--dl": "-0.2s" }}
                    />
                    <i
                      style={{ "--h": "0.57", "--t": "0.50s", "--dl": "-0.5s" }}
                    />
                    <i
                      style={{ "--h": "0.70", "--t": "0.76s", "--dl": "-0.8s" }}
                    />
                    <i
                      style={{ "--h": "0.84", "--t": "1.02s", "--dl": "-0.1s" }}
                    />
                    <i
                      style={{ "--h": "0.98", "--t": "0.63s", "--dl": "-0.4s" }}
                    />
                    <i
                      style={{ "--h": "0.34", "--t": "0.89s", "--dl": "-0.7s" }}
                    />
                  </u>
                  <span className="ph">
                    <img src={imgCyber.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <p>{T("timeSync.s012")}</p>
              </div>
              <div className="cond__card cond--link cond--pass rv">
                <div className="cond__fx" aria-hidden="true">
                  <u />
                  <i style={{ "--dl": "0.00s" }} />
                  <i style={{ "--dl": "-0.75s" }} />
                  <i style={{ "--dl": "-1.50s" }} />
                  <i style={{ "--dl": "-2.25s" }} />
                  <span className="ph">
                    <img src={imgBridge.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <p>{T("timeSync.s013")}</p>
              </div>
              <div className="cond__card cond--ai rv">
                <div className="cond__fx" aria-hidden="true">
                  <div className="detect">
                    <b />
                  </div>
                  <div className="scan" />
                  <span className="ph">
                    <img src={imgSwitches.src} alt="" />
                  </span>
                </div>
                <em>04</em>
                <p>{T("timeSync.s014")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Оборудование ===== */}
        <section className="biz">
          <div className="wrap">
            <header className="shead rv">
              <h2>{T("timeSync.s015")}</h2>
              <p>{T("timeSync.s016")}</p>
            </header>
            <div className="biz__grid">
              <article className="gcard rv">
                <em>01</em>
                <h3>{T("timeSync.s017")}</h3>
                <p>{T("timeSync.s018")}</p>
              </article>
              <article className="gcard rv">
                <em>02</em>
                <h3>{T("timeSync.s019")}</h3>
                <p>{T("timeSync.s020")}</p>
              </article>
              <article className="gcard rv">
                <em>03</em>
                <h3>{T("timeSync.s021")}</h3>
                <p>{T("timeSync.s022")}</p>
              </article>
              <article className="gcard rv">
                <em>04</em>
                <h3>{T("timeSync.s023")}</h3>
                <p>{T("timeSync.s024")}</p>
              </article>
              <article className="gcard rv">
                <em>05</em>
                <h3>{T("timeSync.s025")}</h3>
                <p>{T("timeSync.s026")}</p>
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
