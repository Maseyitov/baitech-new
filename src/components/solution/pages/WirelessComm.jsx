"use client";
// /solution/promyshlennaya-svyaz/besprovodnye-sistemy  ←  ZIP: 05. Беспроводные системы связи
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgBridge from "../../../../assets/png/solution/bridge.png";
import imgCyber from "../../../../assets/png/solution/cyber.png";
import imgDTransport from "../../../../assets/png/solution/d-transport.jpg";
import imgFSounder2 from "../../../../assets/png/solution/f-sounder2.png";
import imgIp from "../../../../assets/png/solution/ip.png";
import imgPMpt from "../../../../assets/png/solution/p-mpt.png";
import imgPPhone from "../../../../assets/png/solution/p-phone.png";
import imgPad from "../../../../assets/png/solution/pad.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgRouter from "../../../../assets/png/solution/router.png";
import useSolutionT from "../useSolutionT";

export default function WirelessComm() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c028"), href: "/solution#dir-1" },
          { label: T("common.c009") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgDTransport.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("common.c009")}</h1>
              <p className="phero__sub">{T("wirelessComm.s001")}</p>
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
            </div>
            <div className="phero__art phero__art--air" aria-hidden="true">
              <i />
              <i />
              <i />
              <s />
              <s />
              <s />
              <div className="phero__glass">
                <img src={imgCyber.src} alt="" />
              </div>
            </div>
          </div>
        </section>
        {/* ===== Вступление ===== */}
        <section className="intro">
          <div className="wrap intro__grid">
            <div className="rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("wirelessComm.s002")}
              </p>
              <h2 style={{ marginTop: "16px" }}>{T("wirelessComm.s003")}</h2>
            </div>
            <div className="cover rv" aria-hidden="true">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                <line x1="50" y1="50" x2="18" y2="22" />
                <line x1="50" y1="50" x2="82" y2="24" />
                <line x1="50" y1="50" x2="14" y2="74" />
                <line x1="50" y1="50" x2="84" y2="78" />
                <line x1="50" y1="50" x2="50" y2="90" />
              </svg>{" "}
              <i />
              <i />
              <i />{" "}
              <b style={{ left: "18%", top: "22%", "--dl": "0.0s" }}>
                {T("wirelessComm.s004")}
              </b>{" "}
              <b style={{ left: "82%", top: "24%", "--dl": "-0.6s" }}>
                {T("wirelessComm.s004")}
              </b>{" "}
              <b style={{ left: "14%", top: "74%", "--dl": "-1.2s" }}>
                {T("wirelessComm.s004")}
              </b>{" "}
              <b style={{ left: "84%", top: "78%", "--dl": "-1.8s" }}>
                {T("wirelessComm.s004")}
              </b>{" "}
              <b style={{ left: "50%", top: "90%", "--dl": "-2.4s" }}>
                {T("wirelessComm.s005")}
              </b>{" "}
              <b className="core" style={{ left: "50%", top: "50%" }}>
                {T("wirelessComm.s006")}
              </b>
            </div>
          </div>
        </section>
        {/* ===== Возможности ===== */}
        <section className="cond">
          <div className="wrap">
            <div className="cond__grid cond__grid--5">
              <div className="cond__card cond--alert rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgFSounder2.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <h3>{T("wirelessComm.s007")}</h3>
              </div>
              <div className="cond__card cond--crypto rv">
                <div className="cond__fx" aria-hidden="true">
                  <u>
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                  </u>
                  <u>
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                  </u>
                  <u>
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                  </u>
                  <u>
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                    A7 F3 0B 9C 4E D1 68 2F B5 E0 17 8A C4 3D 91 6E 5B F8 02 7C
                  </u>
                  <span className="ph">
                    <img src={imgPMpt.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <h3>{T("wirelessComm.s008")}</h3>
              </div>
              <div className="cond__card cond--group rv">
                <div className="cond__fx" aria-hidden="true">
                  <b />
                  <i style={{ "--a": "-90deg", "--dl": "0.0s" }} />
                  <i style={{ "--a": "-30deg", "--dl": "-0.5s" }} />
                  <i style={{ "--a": "30deg", "--dl": "-1.0s" }} />
                  <i style={{ "--a": "90deg", "--dl": "-1.5s" }} />
                  <i style={{ "--a": "150deg", "--dl": "-2.0s" }} />
                  <i style={{ "--a": "210deg", "--dl": "-2.5s" }} />
                  <span className="ph">
                    <img src={imgPPhone.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <h3>{T("wirelessComm.s009")}</h3>
              </div>
              <div className="cond__card cond--link rv">
                <div className="cond__fx" aria-hidden="true">
                  <b className="l s">{T("wirelessComm.s006")}</b>
                  <b className="r s">{T("wirelessComm.s004")}</b>
                  <u />
                  <i style={{ "--dl": "0.0s" }} className="" />
                  <i style={{ "--dl": "-0.5s" }} className="back" />
                  <i style={{ "--dl": "-1.0s" }} className="" />
                  <i style={{ "--dl": "-1.5s" }} className="back" />
                  <i style={{ "--dl": "-2.0s" }} className="" />
                  <i style={{ "--dl": "-2.5s" }} className="back" />
                  <span className="ph">
                    <img src={imgBridge.src} alt="" />
                  </span>
                </div>
                <em>04</em>
                <h3>{T("wirelessComm.s010")}</h3>
              </div>
              <div className="cond__card cond--rec rv">
                <div className="cond__fx" aria-hidden="true">
                  <b className="live">
                    <s />
                    LIVE
                  </b>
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
                    <i
                      style={{ "--h": "0.48", "--t": "0.50s", "--dl": "0.0s" }}
                    />
                    <i
                      style={{ "--h": "0.61", "--t": "0.76s", "--dl": "-0.3s" }}
                    />
                    <i
                      style={{ "--h": "0.75", "--t": "1.02s", "--dl": "-0.6s" }}
                    />
                    <i
                      style={{ "--h": "0.89", "--t": "0.63s", "--dl": "-0.9s" }}
                    />
                    <i
                      style={{ "--h": "0.25", "--t": "0.89s", "--dl": "-0.2s" }}
                    />
                    <i
                      style={{ "--h": "0.39", "--t": "0.50s", "--dl": "-0.5s" }}
                    />
                    <i
                      style={{ "--h": "0.52", "--t": "0.76s", "--dl": "-0.8s" }}
                    />
                    <i
                      style={{ "--h": "0.66", "--t": "1.02s", "--dl": "-0.1s" }}
                    />
                    <i
                      style={{ "--h": "0.80", "--t": "0.63s", "--dl": "-0.4s" }}
                    />
                    <i
                      style={{ "--h": "0.93", "--t": "0.89s", "--dl": "-0.7s" }}
                    />
                  </u>
                  <span className="ph">
                    <img src={imgPad.src} alt="" />
                  </span>
                </div>
                <em>05</em>
                <h3>{T("wirelessComm.s011")}</h3>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Стандарты ===== */}
        <section className="stds">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("wirelessComm.s012")}
              </p>
              <h2>{T("wirelessComm.s013")}</h2>
            </header>
            <div className="stds__grid">
              <article className="std rv">
                <div className="std__stage" aria-hidden="true">
                  <em>DECT</em>
                  <div className="bars">
                    <i />
                    <i />
                    <i />
                    <i />
                    <i />
                  </div>
                </div>
                <div className="std__body">
                  <h4>{T("wirelessComm.s014")}</h4>
                  <p>{T("wirelessComm.s015")}</p>
                </div>
              </article>
              <article className="std rv">
                <div className="std__stage" aria-hidden="true">
                  <em>Wi-Fi</em>
                  <img className="std__ph" src={imgRouter.src} alt="" />
                  <div className="roam">
                    <i />
                  </div>
                </div>
                <div className="std__body">
                  <h4>{T("wirelessComm.s016")}</h4>
                  <p>{T("wirelessComm.s017")}</p>
                </div>
              </article>
              <article className="std rv">
                <div className="std__stage" aria-hidden="true">
                  <em>IP</em>
                  <img className="std__ph" src={imgIp.src} alt="" />
                </div>
                <div className="std__body">
                  <h4>{T("wirelessComm.s018")}</h4>
                  <p>{T("wirelessComm.s019")}</p>
                </div>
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
            <p className="rv">{T("wirelessComm.s020")}</p>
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
