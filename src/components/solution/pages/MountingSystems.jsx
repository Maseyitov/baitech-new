"use client";
// /solution/elektrooborudovanie/sistemy-elektropitaniya  ←  ZIP: 12. Монтажные системы
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgF1 from "../../../../assets/png/solution/f1.png";
import imgF2 from "../../../../assets/png/solution/f2.png";
import imgFloor1 from "../../../../assets/png/solution/floor1.jpg";
import imgFloor2 from "../../../../assets/png/solution/floor2.jpg";
import imgFloor3 from "../../../../assets/png/solution/floor3.jpg";
import imgK1 from "../../../../assets/png/solution/k1.png";
import imgK2 from "../../../../assets/png/solution/k2.png";
import imgK3 from "../../../../assets/png/solution/k3.webp";
import imgK4 from "../../../../assets/png/solution/k4.webp";
import imgK5 from "../../../../assets/png/solution/k5.webp";
import imgK6 from "../../../../assets/png/solution/k6.webp";
import imgK7 from "../../../../assets/png/solution/k7.webp";
import imgK8 from "../../../../assets/png/solution/k8.png";
import imgK9 from "../../../../assets/png/solution/k9.webp";
import imgM1 from "../../../../assets/png/solution/m1.png";
import imgM2 from "../../../../assets/png/solution/m2.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgPower from "../../../../assets/png/solution/power.jpg";
import useSolutionT from "../useSolutionT";

export default function MountingSystems() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c017"), href: "/solution#dir-3" },
          { label: T("common.c019") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--cable">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgPower.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("mountingSystems.s001")}</h1>
              <p className="phero__sub">{T("common.c096")}</p>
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
                <Link href="/solution/elektrooborudovanie/promyshlennoe-osveshchenie">
                  {T("common.c020")}
                </Link>{" "}
                <Link href="/solution/elektrooborudovanie/monitoring-i-kontrol">
                  {T("common.c021")}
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
                <img src={imgK1.src} alt="" />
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
        {/* ===== Преимущества ===== */}
        <section className="cond cond--gap">
          <div className="wrap">
            <div className="cond__grid cond__grid--4">
              <div className="cond__card cond--ring rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgK1.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <h3>{T("common.c098")}</h3>
                <p className="cond__txt">{T("common.c099")}</p>
              </div>
              <div className="cond__card cond--ai rv">
                <div className="cond__fx" aria-hidden="true">
                  <div className="detect">
                    <b />
                  </div>
                  <div className="scan" />
                  <span className="ph">
                    <img src={imgK9.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <h3>{T("common.c100")}</h3>
                <p className="cond__txt">{T("common.c101")}</p>
              </div>
              <div className="cond__card cond--link cond--pass rv">
                <div className="cond__fx" aria-hidden="true">
                  <u />
                  <i style={{ "--dl": "0.00s" }} />
                  <i style={{ "--dl": "-0.75s" }} />
                  <i style={{ "--dl": "-1.50s" }} />
                  <i style={{ "--dl": "-2.25s" }} />
                  <span className="ph">
                    <img src={imgK4.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <h3>{T("common.c102")}</h3>
                <p className="cond__txt">{T("common.c103")}</p>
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
                    <img src={imgK5.src} alt="" />
                  </span>
                </div>
                <em>04</em>
                <h3>{T("common.c104")}</h3>
                <p className="cond__txt">{T("common.c105")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Каталог решений ===== */}
        <section className="kcat">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("common.c001")}
              </p>
              <h2>{T("common.c106")}</h2>
              <p>{T("common.c107")}</p>
            </header>
            <div className="kcat__grid">
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK1.src} alt={T("common.c018")} loading="lazy" />
                </div>
                <figcaption>{T("common.c018")}</figcaption>
              </figure>
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK9.src} alt={T("common.c108")} loading="lazy" />
                </div>
                <figcaption>{T("common.c108")}</figcaption>
              </figure>
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK8.src} alt={T("common.c109")} loading="lazy" />
                </div>
                <figcaption>{T("common.c109")}</figcaption>
              </figure>
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK7.src} alt={T("common.c110")} loading="lazy" />
                </div>
                <figcaption>{T("common.c110")}</figcaption>
              </figure>
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK6.src} alt={T("common.c111")} loading="lazy" />
                </div>
                <figcaption>{T("common.c111")}</figcaption>
              </figure>
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK5.src} alt={T("common.c112")} loading="lazy" />
                </div>
                <figcaption>{T("common.c112")}</figcaption>
              </figure>
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK4.src} alt={T("common.c113")} loading="lazy" />
                </div>
                <figcaption>{T("common.c113")}</figcaption>
              </figure>
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK3.src} alt={T("common.c114")} loading="lazy" />
                </div>
                <figcaption>{T("common.c114")}</figcaption>
              </figure>
              <figure className="ktile rv">
                <div className="ktile__pic">
                  <img src={imgK2.src} alt={T("common.c115")} loading="lazy" />
                </div>
                <figcaption>{T("common.c115")}</figcaption>
              </figure>
            </div>
          </div>
        </section>
        {/* ===== Продукты из металла ===== */}
        <section className="feat">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              <div className="duo">
                <img src={imgM1.src} alt={T("common.c116")} loading="lazy" />
                <img src={imgM2.src} alt={T("common.c116")} loading="lazy" />
              </div>
            </div>
            <div>
              <h2 className="rv">{T("common.c117")}</h2>
              <p className="feat__lead rv">{T("common.c118")}</p>
              <ul className="checks">
                <li className="rv">{T("common.c119")}</li>
                <li className="rv">{T("common.c120")}</li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Продукты из FPR ===== */}
        <section className="feat feat--flip feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--r">
              <div className="duo">
                <img src={imgF1.src} alt={T("common.c121")} loading="lazy" />
                <img src={imgF2.src} alt={T("common.c121")} loading="lazy" />
              </div>
            </div>
            <div>
              <h2 className="rv">{T("common.c122")}</h2>
              <p className="feat__lead rv">{T("common.c118")}</p>
              <ul className="checks">
                <li className="rv">
                  <b>{T("common.c123")}</b>
                  <br />
                  {T("common.c124")}
                </li>
                <li className="rv">
                  <b>{T("common.c125")}</b>
                  <br />
                  {T("common.c126")}
                </li>
                <li className="rv">
                  <b>{T("common.c127")}</b>
                  <br />
                  {T("common.c128")}
                </li>
                <li className="rv">
                  <b>{T("common.c129")}</b>
                  <br />
                  {T("common.c130")}
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Фальшпол ===== */}
        <section className="cond floor">
          <div className="wrap">
            <h3 className="rv">{T("common.c131")}</h3>
            <p className="cond__lead rv">{T("common.c132")}</p>
            <div className="floor__grid">
              <article className="fcard rv">
                <em>01</em>
                <h3>{T("common.c133")}</h3>
                <button
                  className="zoom"
                  type="button"
                  data-zoom={imgFloor1.src}
                  data-cap={T("common.c134")}
                >
                  <img
                    src={imgFloor1.src}
                    alt={T("common.c134")}
                    loading="lazy"
                  />
                </button>
                <p>{T("common.c134")}</p>
              </article>
              <article className="fcard rv">
                <em>02</em>
                <h3>{T("common.c135")}</h3>
                <button
                  className="zoom"
                  type="button"
                  data-zoom={imgFloor2.src}
                  data-cap={T("common.c136")}
                >
                  <img
                    src={imgFloor2.src}
                    alt={T("common.c136")}
                    loading="lazy"
                  />
                </button>
                <p>{T("common.c136")}</p>
              </article>
              <article className="fcard rv">
                <em>03</em>
                <h3>{T("common.c137")}</h3>
                <button
                  className="zoom"
                  type="button"
                  data-zoom={imgFloor3.src}
                  data-cap={T("common.c138")}
                >
                  <img
                    src={imgFloor3.src}
                    alt={T("common.c138")}
                    loading="lazy"
                  />
                </button>
                <p>{T("common.c138")}</p>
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
