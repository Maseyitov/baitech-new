"use client";
// /solution/elektrooborudovanie/monitoring-i-kontrol  ←  ZIP: 14. Система контроля и мониторинга
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgCtrl1 from "../../../../assets/png/solution/ctrl1.jpg";
import imgMonAcros from "../../../../assets/png/solution/mon-acros.png";
import imgMonOblasti from "../../../../assets/png/solution/mon-oblasti.svg";
import imgMonitoring from "../../../../assets/png/solution/monitoring.jpg";
import imgMonitors from "../../../../assets/png/solution/monitors.png";
import imgPad from "../../../../assets/png/solution/pad.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgSTerminal from "../../../../assets/png/solution/s-terminal.png";
import imgSafecity from "../../../../assets/png/solution/safecity.jpg";
import imgSoft from "../../../../assets/png/solution/soft.png";
import imgStorage from "../../../../assets/png/solution/storage.png";
import useSolutionT from "../useSolutionT";

export default function ControlMonitoring() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c017"), href: "/solution#dir-3" },
          { label: T("common.c021") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--mon">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgSafecity.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("controlMonitoring.s001")}</h1>
              <p className="phero__sub">{T("controlMonitoring.s002")}</p>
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
              <nav className="rel" aria-label={T("common.c097")}>
                <Link href="/solution/elektrooborudovanie/kabelnesushchie-sistemy">
                  {T("common.c018")}
                </Link>{" "}
                <Link href="/solution/elektrooborudovanie/sistemy-elektropitaniya">
                  {T("common.c019")}
                </Link>{" "}
                <Link href="/solution/elektrooborudovanie/promyshlennoe-osveshchenie">
                  {T("common.c020")}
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
                <img src={imgSoft.src} alt="" />
              </div>
            </div>
          </div>
        </section>
        {/* ===== Возможности системы ===== */}
        <section className="feat feat--sticky feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              <div className="photo">
                <img
                  src={imgCtrl1.src}
                  alt={T("controlMonitoring.s003")}
                  loading="lazy"
                  data-par=""
                />
                <div className="scan" aria-hidden="true" />
                <div className="hud hud--pulse" aria-hidden="true">
                  <svg viewBox="0 0 120 28">
                    <path d="M0 14h22l5-9 7 18 6-13 4 4h18l5-9 7 18 6-13 4 4h36" />
                  </svg>
                  <span>{T("controlMonitoring.s004")}</span>
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow rv">
                <span className="dot" />
                {T("controlMonitoring.s005")}
              </p>
              <ul className="checks" style={{ marginTop: "22px" }}>
                <li className="rv">{T("controlMonitoring.s006")}</li>
                <li className="rv">{T("controlMonitoring.s007")}</li>
                <li className="rv">{T("controlMonitoring.s008")}</li>
                <li className="rv">{T("controlMonitoring.s009")}</li>
                <li className="rv">{T("controlMonitoring.s010")}</li>
                <li className="rv">{T("controlMonitoring.s011")}</li>
                <li className="rv">{T("controlMonitoring.s012")}</li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Внедрение системы позволит ===== */}
        <section className="cond comp">
          <div className="wrap">
            <h3 className="rv">{T("controlMonitoring.s013")}</h3>
            <div className="comp__grid comp__grid--5">
              <article className="comp__card comp__card--n rv">
                <em>01</em>
                <h4>{T("controlMonitoring.s014")}</h4>
              </article>
              <article className="comp__card comp__card--n rv">
                <em>02</em>
                <h4>{T("controlMonitoring.s015")}</h4>
              </article>
              <article className="comp__card comp__card--n rv">
                <em>03</em>
                <h4>{T("controlMonitoring.s016")}</h4>
              </article>
              <article className="comp__card comp__card--n rv">
                <em>04</em>
                <h4>{T("controlMonitoring.s017")}</h4>
              </article>
              <article className="comp__card comp__card--n rv">
                <em>05</em>
                <h4>{T("controlMonitoring.s018")}</h4>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Области применения ===== */}
        <section className="arch">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("controlMonitoring.s019")}
              </p>
              <h2>{T("controlMonitoring.s020")}</h2>
              <p>{T("controlMonitoring.s021")}</p>
            </header>
            <div className="arch__pic rv">
              <button
                className="zoom"
                type="button"
                data-zoom={imgMonOblasti.src}
                data-cap={T("controlMonitoring.s022")}
              >
                <img
                  src={imgMonOblasti.src}
                  alt={T("controlMonitoring.s022")}
                  loading="lazy"
                />
                <span className="sweep" />
              </button>
            </div>
          </div>
        </section>
        {/* ===== Armtel Info Monitoring ===== */}
        <section className="feat feat--flip feat--sticky feat--last feat--top0">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--r">
              <div className="photo">
                <img
                  src={imgMonitoring.src}
                  alt={T("controlMonitoring.s023")}
                  loading="lazy"
                  data-par=""
                />
                <div className="detect" aria-hidden="true">
                  <b />
                  <span>Armtel Info Monitoring</span>
                </div>
                <div className="scan" aria-hidden="true" />
              </div>
            </div>
            <div>
              <h2 className="rv">{T("controlMonitoring.s024")}</h2>
              <p className="feat__lead rv">{T("controlMonitoring.s025")}</p>
              <p className="feat__note rv">{T("controlMonitoring.s026")}</p>
              <ul className="checks checks--tight">
                <li className="rv">{T("controlMonitoring.s027")}</li>
                <li className="rv">{T("controlMonitoring.s028")}</li>
                <li className="rv">{T("controlMonitoring.s029")}</li>
                <li className="rv">{T("controlMonitoring.s030")}</li>
                <li className="rv">{T("controlMonitoring.s031")}</li>
                <li className="rv">{T("controlMonitoring.s032")}</li>
                <li className="rv">{T("controlMonitoring.s033")}</li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== ПО и сервер данных ===== */}
        <section className="cond">
          <div className="wrap">
            <h3 className="rv">{T("controlMonitoring.s034")}</h3>
            <div className="cond__grid cond__grid--five">
              <div className="cond__card cond--ring rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgStorage.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <p>{T("controlMonitoring.s035")}</p>
              </div>
              <div className="cond__card cond--ai rv">
                <div className="cond__fx" aria-hidden="true">
                  <div className="detect">
                    <b />
                  </div>
                  <div className="scan" />
                  <span className="ph">
                    <img src={imgSTerminal.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <p>{T("controlMonitoring.s036")}</p>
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
                  </u>
                  <span className="ph">
                    <img src={imgSoft.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <p>{T("controlMonitoring.s037")}</p>
              </div>
              <div className="cond__card cond--link cond--pass rv">
                <div className="cond__fx" aria-hidden="true">
                  <u />
                  <i style={{ "--dl": "0.00s" }} />
                  <i style={{ "--dl": "-0.75s" }} />
                  <i style={{ "--dl": "-1.50s" }} />
                  <i style={{ "--dl": "-2.25s" }} />
                  <span className="ph">
                    <img src={imgPad.src} alt="" />
                  </span>
                </div>
                <em>04</em>
                <p>{T("common.c104")}</p>
              </div>
              <div className="cond__card cond--ring rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgMonitors.src} alt="" />
                  </span>
                </div>
                <em>05</em>
                <p>{T("controlMonitoring.s038")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Комплексный контроль ===== */}
        <section className="feat feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              <button
                className="zoom"
                type="button"
                data-zoom={imgMonAcros.src}
                data-cap={T("controlMonitoring.s039")}
              >
                <img
                  src={imgMonAcros.src}
                  alt={T("controlMonitoring.s039")}
                  loading="lazy"
                />
                <span className="sweep" />
              </button>
            </div>
            <div>
              <h2 className="rv">{T("controlMonitoring.s040")}</h2>
              <p className="feat__lead rv">Armtel Info Monitoring</p>
              <ul className="checks">
                <li className="rv">{T("controlMonitoring.s041")}</li>
                <li className="rv">{T("controlMonitoring.s042")}</li>
                <li className="rv">{T("controlMonitoring.s043")}</li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Преимущества ACROS ===== */}
        <section className="biz biz--top0">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                ACROS
              </p>
              <h2>{T("controlMonitoring.s044")}</h2>
            </header>
            <div className="biz__grid biz__grid--3">
              <article className="gcard gcard--solo rv">
                <em>01</em>
                <h3>{T("controlMonitoring.s045")}</h3>
              </article>
              <article className="gcard gcard--solo rv">
                <em>02</em>
                <h3>{T("controlMonitoring.s046")}</h3>
              </article>
              <article className="gcard gcard--solo rv">
                <em>03</em>
                <h3>{T("controlMonitoring.s047")}</h3>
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
