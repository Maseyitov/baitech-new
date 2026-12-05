"use client";
// /solution/promyshlennaya-svyaz/telefonnaya-svyaz  ←  ZIP: 04. Телефонная связь
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgAp from "../../../../assets/png/solution/ap.png";
import imgAr25 from "../../../../assets/png/solution/ar25.png";
import imgArchTel from "../../../../assets/png/solution/arch-tel.jpg";
import imgControllers from "../../../../assets/png/solution/controllers.png";
import imgDTransport from "../../../../assets/png/solution/d-transport.jpg";
import imgDwex from "../../../../assets/png/solution/dwex.png";
import imgMonitors from "../../../../assets/png/solution/monitors.png";
import imgNvr from "../../../../assets/png/solution/nvr.png";
import imgPAudio from "../../../../assets/png/solution/p-audio.png";
import imgPPhone from "../../../../assets/png/solution/p-phone.png";
import imgPad from "../../../../assets/png/solution/pad.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgStorage from "../../../../assets/png/solution/storage.png";
import imgSwitches from "../../../../assets/png/solution/switches.png";
import useSolutionT from "../useSolutionT";

export default function TelephoneComm() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c028"), href: "/solution#dir-1" },
          { label: T("common.c008") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgDTransport.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("common.c008")}</h1>
              <p className="phero__sub">{T("telephoneComm.s001")}</p>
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
            <div className="phero__art" aria-hidden="true">
              <i />
              <i />
              <i /> <img src={imgPad.src} alt="" />
            </div>
          </div>
        </section>
        {/* ===== Вступление ===== */}
        <section className="intro">
          <div className="wrap intro__grid">
            <div className="rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("telephoneComm.s002")}
              </p>
              <h2 style={{ marginTop: "16px" }}>{T("telephoneComm.s003")}</h2>
              <p className="intro__lead">{T("telephoneComm.s004")}</p>
            </div>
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
        <section className="cond">
          <div className="wrap">
            <div className="cond__grid cond__grid--3">
              <div className="cond__card cond--zones rv">
                <div className="cond__fx" aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="50" y1="50" x2="17" y2="30" />
                    <line x1="50" y1="50" x2="77" y2="32" />
                    <line x1="50" y1="50" x2="15" y2="80" />
                    <line x1="50" y1="50" x2="82" y2="80" />
                    <line x1="50" y1="50" x2="50" y2="91" />
                  </svg>
                  <b style={{ left: "17%", top: "30%", "--dl": "0.0s" }}>
                    {T("telephoneComm.s005")}
                  </b>
                  <b style={{ left: "77%", top: "32%", "--dl": "-0.5s" }}>
                    {T("telephoneComm.s006")}
                  </b>
                  <b style={{ left: "15%", top: "80%", "--dl": "-1.0s" }}>
                    {T("telephoneComm.s007")}
                  </b>
                  <b style={{ left: "82%", top: "80%", "--dl": "-1.5s" }}>
                    {T("telephoneComm.s008")}
                  </b>
                  <b style={{ left: "50%", top: "91%", "--dl": "-2.0s" }}>
                    {T("telephoneComm.s009")}
                  </b>
                  <span className="ph">
                    <img src={imgPPhone.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <h3>{T("telephoneComm.s010")}</h3>
                <p className="cond__txt">{T("telephoneComm.s011")}</p>
              </div>
              <div className="cond__card cond--link rv">
                <div className="cond__fx" aria-hidden="true">
                  <b className="l">IP</b>
                  <b className="r">{T("common.c084")}</b>
                  <u />
                  <i style={{ "--dl": "0.0s" }} className="" />
                  <i style={{ "--dl": "-0.5s" }} className="back" />
                  <i style={{ "--dl": "-1.0s" }} className="" />
                  <i style={{ "--dl": "-1.5s" }} className="back" />
                  <i style={{ "--dl": "-2.0s" }} className="" />
                  <i style={{ "--dl": "-2.5s" }} className="back" />
                  <span className="ph">
                    <img src={imgSwitches.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <h3>{T("telephoneComm.s012")}</h3>
                <p className="cond__txt">{T("telephoneComm.s013")}</p>
              </div>
              <div className="cond__card cond--rec rv">
                <div className="cond__fx" aria-hidden="true">
                  <b>
                    <s />
                    REC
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
                  </u>
                  <span className="ph">
                    <img src={imgNvr.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <h3>{T("telephoneComm.s014")}</h3>
                <p className="cond__txt">{T("telephoneComm.s015")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Архитектура ===== */}
        <section className="arch">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("telephoneComm.s016")}
              </p>
              <h2>{T("telephoneComm.s017")}</h2>
            </header>
            <div className="arch__pic rv">
              {/* fm:arch-tel.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g fmap--wide"
                  data-links="abk<>call;abk<>office;zone<>abk;abk<>mon;abk>lan;lan<>tfop;lan<>ipo;abk>din"
                  style={{
                    gridTemplateColumns: "repeat(6,1fr)",
                    gridTemplateAreas:
                      "'call call call office office office' 'zone zone abk abk mon mon' 'gap1 gap1 gap1 gap1 lan tfop' 'din din din ipo ipo ipo'",
                    "--minw": "820px",
                    "--gy": "44px",
                    "--gx": "40px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgArchTel.src}
                    data-cap={T("telephoneComm.s018")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode fnode--zone"
                    data-id="call"
                    style={{ gridArea: "call", "--st": "0" }}
                  >
                    <span>{T("telephoneComm.s019")}</span>
                    <div className="fnode__pics">
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                    </div>
                    <small>{T("telephoneComm.s020")}</small>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="office"
                    style={{ gridArea: "office", "--st": "0" }}
                  >
                    <span>{T("telephoneComm.s021")}</span>
                    <div className="fnode__pics">
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="8" y="3" width="8" height="18" rx="2" />
                        <path d="M11 18h2M10 3V1.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="8" y="3" width="8" height="18" rx="2" />
                        <path d="M11 18h2M10 3V1.5" />
                      </svg>
                    </div>
                    <small>{T("telephoneComm.s022")}</small>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="zone"
                    style={{ gridArea: "zone", "--st": "1" }}
                  >
                    <span>{T("telephoneComm.s023")}</span>
                    <div className="fnode__pics">
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="8" y="3" width="8" height="18" rx="2" />
                        <path d="M11 18h2M10 3V1.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="8" y="3" width="8" height="18" rx="2" />
                        <path d="M11 18h2M10 3V1.5" />
                      </svg>
                      <img src={imgAp.src} alt="" loading="lazy" />
                    </div>
                    <small>{T("telephoneComm.s024")}</small>
                  </div>
                  <div
                    className="fnode fnode--zone fnode--core"
                    data-id="abk"
                    style={{ gridArea: "abk", "--st": "1" }}
                  >
                    <span>{T("common.c085")}</span>
                    <div className="fnode__pics">
                      <img src={imgControllers.src} alt="" loading="lazy" />
                      <img src={imgNvr.src} alt="" loading="lazy" />
                      <img src={imgStorage.src} alt="" loading="lazy" />
                      <img src={imgPPhone.src} alt="" loading="lazy" />
                    </div>
                    <small>{T("telephoneComm.s025")}</small>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="mon"
                    style={{ gridArea: "mon", "--st": "1" }}
                  >
                    <span>{T("telephoneComm.s026")}</span>
                    <div className="fnode__pics">
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <img src={imgMonitors.src} alt="" loading="lazy" />
                    </div>
                    <small>{T("telephoneComm.s020")}</small>
                  </div>
                  <div
                    className="fnode fnode--big"
                    data-id="lan"
                    style={{ gridArea: "lan", "--st": "2" }}
                  >
                    <span>LAN</span>
                  </div>
                  <div
                    className="fnode fnode--big"
                    data-id="tfop"
                    style={{ gridArea: "tfop", "--st": "2" }}
                  >
                    <span>{T("common.c086")}</span>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="din"
                    style={{ gridArea: "din", "--st": "3" }}
                  >
                    <span>{T("common.c087")}</span>
                    <div className="fnode__pics">
                      <img src={imgPad.src} alt="" loading="lazy" />
                      <img src={imgDwex.src} alt="" loading="lazy" />
                      <img src={imgPAudio.src} alt="" loading="lazy" />
                      <img src={imgAr25.src} alt="" loading="lazy" />
                    </div>
                    <small>{T("telephoneComm.s027")}</small>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="ipo"
                    style={{ gridArea: "ipo", "--st": "3" }}
                  >
                    <span>{T("common.c087")}</span>
                    <div className="fnode__pics">
                      <img src={imgPad.src} alt="" loading="lazy" />
                      <img src={imgPAudio.src} alt="" loading="lazy" />
                      <img src={imgSwitches.src} alt="" loading="lazy" />
                      <img src={imgAr25.src} alt="" loading="lazy" />
                    </div>
                    <small>{T("telephoneComm.s028")}</small>
                  </div>
                </div>
              </div>
              {/* /fm:arch-tel.jpg */}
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
