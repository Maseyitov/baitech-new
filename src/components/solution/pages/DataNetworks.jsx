"use client";
// /solution/infrastruktura/seti-peredachi-dannyh  ←  ZIP: 15. Сети и системы передачи данных
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgAp from "../../../../assets/png/solution/ap.png";
import imgAr25 from "../../../../assets/png/solution/ar25.png";
import imgCyber from "../../../../assets/png/solution/cyber.png";
import imgDwex from "../../../../assets/png/solution/dwex.png";
import imgMonitors from "../../../../assets/png/solution/monitors.png";
import imgMpls from "../../../../assets/png/solution/mpls.jpg";
import imgNvr from "../../../../assets/png/solution/nvr.png";
import imgPAudio from "../../../../assets/png/solution/p-audio.png";
import imgPIpcam from "../../../../assets/png/solution/p-ipcam.png";
import imgPad from "../../../../assets/png/solution/pad.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgRouter from "../../../../assets/png/solution/router.png";
import imgSmartcity from "../../../../assets/png/solution/smartcity.jpg";
import imgStorage from "../../../../assets/png/solution/storage.png";
import imgSwitches from "../../../../assets/png/solution/switches.png";
import useSolutionT from "../useSolutionT";

export default function DataNetworks() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c003"), href: "/solution#dir-4" },
          { label: T("common.c022") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--net">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgSmartcity.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("common.c022")}</h1>
              <p className="phero__sub">{T("dataNetworks.s001")}</p>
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
                <Link href="/solution/infrastruktura/bshpd-i-rrl">
                  {T("common.c023")}
                </Link>{" "}
                <Link href="/solution/infrastruktura/sistemy-obrabotki-i-hraneniya-dannyh">
                  {T("common.c024")}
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
                <img src={imgSwitches.src} alt="" />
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
        <section className="cond cond--gap">
          <div className="wrap">
            <div className="cond__grid cond__grid--4">
              <div className="cond__card cond--ring rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgSwitches.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <h3>{T("dataNetworks.s002")}</h3>
                <p className="cond__txt">{T("dataNetworks.s003")}</p>
              </div>
              <div className="cond__card cond--link cond--pass rv">
                <div className="cond__fx" aria-hidden="true">
                  <u />
                  <i style={{ "--dl": "0.00s" }} />
                  <i style={{ "--dl": "-0.75s" }} />
                  <i style={{ "--dl": "-1.50s" }} />
                  <i style={{ "--dl": "-2.25s" }} />
                  <span className="ph">
                    <img src={imgRouter.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <h3>{T("dataNetworks.s004")}</h3>
                <p className="cond__txt">{T("dataNetworks.s005")}</p>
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
                    <img src={imgMonitors.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <h3>{T("common.c140")}</h3>
                <p className="cond__txt">{T("common.c141")}</p>
              </div>
              <div className="cond__card cond--ai rv">
                <div className="cond__fx" aria-hidden="true">
                  <div className="detect">
                    <b />
                  </div>
                  <div className="scan" />
                  <span className="ph">
                    <img src={imgCyber.src} alt="" />
                  </span>
                </div>
                <em>04</em>
                <h3>{T("dataNetworks.s006")}</h3>
                <p className="cond__txt">{T("dataNetworks.s007")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== MPLS ===== */}
        <section className="feat feat--sticky feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              {/* fm:mpls.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g fmap--wide"
                  data-links="mpls<>tfop;mpls<>inet;office<>mpls;abk<>mpls;office<>abk;abk<>prom;mpls<>rem;mpls<>per;disp<>mpls;mpls>mon;mpls<>dc;dc<>gps"
                  style={{
                    gridTemplateColumns: "1fr 1.3fr 1.3fr 1.3fr",
                    gridTemplateAreas:
                      "'tfop office abk prom' 'inet mpls mpls rem' 'disp mpls mpls per' 'mon dc dc gps'",
                    "--minw": "860px",
                    "--gy": "44px",
                    "--gx": "44px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgMpls.src}
                    data-cap={T("dataNetworks.s008")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode fnode--big"
                    data-id="tfop"
                    style={{ gridArea: "tfop", "--st": "0" }}
                  >
                    <span>{T("common.c086")}</span>
                  </div>
                  <div
                    className="fnode fnode--big"
                    data-id="inet"
                    style={{ gridArea: "inet", "--st": "0" }}
                  >
                    <span>Internet</span>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="office"
                    style={{ gridArea: "office", "--st": "1" }}
                  >
                    <span>{T("dataNetworks.s009")}</span>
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
                        <path d="M3 8.5c0-1.4 4-3 9-3s9 1.6 9 3V10h-5V8.5H8V10H3z" />
                        <path d="M7 10l-1.5 9.5h13L17 10" />
                        <circle cx="12" cy="14.5" r="2.5" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="3" y="4" width="18" height="12" rx="2" />
                        <path d="M8 20h8M12 16v4" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="3" y="4" width="18" height="12" rx="2" />
                        <path d="M8 20h8M12 16v4" />
                      </svg>
                      <img src={imgAp.src} alt="" loading="lazy" />
                      <img src={imgSwitches.src} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="abk"
                    style={{ gridArea: "abk", "--st": "1" }}
                  >
                    <span>{T("common.c085")}</span>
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
                        <rect x="3" y="4" width="18" height="12" rx="2" />
                        <path d="M8 20h8M12 16v4" />
                      </svg>
                      <img src={imgSwitches.src} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="prom"
                    style={{ gridArea: "prom", "--st": "2" }}
                  >
                    <span>{T("common.c087")}</span>
                    <div className="fnode__pics">
                      <img src={imgDwex.src} alt="" loading="lazy" />
                      <img src={imgDwex.src} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div
                    className="fnode fnode--core fnode--ring"
                    data-id="mpls"
                    style={{ gridArea: "mpls", "--st": "2" }}
                  >
                    <div className="fnode__pics">
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="5" y="3" width="14" height="18" rx="2" />
                        <path d="M8 7h8M8 11h8M8 17h2" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="5" y="3" width="14" height="18" rx="2" />
                        <path d="M8 7h8M8 11h8M8 17h2" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="5" y="3" width="14" height="18" rx="2" />
                        <path d="M8 7h8M8 11h8M8 17h2" />
                      </svg>
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="5" y="3" width="14" height="18" rx="2" />
                        <path d="M8 7h8M8 11h8M8 17h2" />
                      </svg>
                    </div>
                    <span>MPLS</span>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="rem"
                    style={{ gridArea: "rem", "--st": "3" }}
                  >
                    <span>{T("dataNetworks.s010")}</span>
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
                      <img src={imgSwitches.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="per"
                    style={{ gridArea: "per", "--st": "3" }}
                  >
                    <span>{T("dataNetworks.s011")}</span>
                    <div className="fnode__pics">
                      <img src={imgSwitches.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="disp"
                    style={{ gridArea: "disp", "--st": "1" }}
                  >
                    <div className="fnode__pics">
                      <img src={imgPad.src} alt="" loading="lazy" />
                      <img src={imgPAudio.src} alt="" loading="lazy" />
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3.5 2" />
                      </svg>
                      <img src={imgAr25.src} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="mon"
                    style={{ gridArea: "mon", "--st": "3" }}
                  >
                    <span>{T("common.c026")}</span>
                    <div className="fnode__pics">
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <circle cx="12" cy="12" r="9" />
                        <path d="M12 7v5l3.5 2" />
                      </svg>
                      <img src={imgMonitors.src} alt="" loading="lazy" />
                      <img src={imgNvr.src} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="dc"
                    style={{ gridArea: "dc", "--st": "3" }}
                  >
                    <span>{T("dataNetworks.s012")}</span>
                    <div className="fnode__pics">
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <rect x="3" y="4" width="18" height="12" rx="2" />
                        <path d="M8 20h8M12 16v4" />
                      </svg>
                      <img src={imgStorage.src} alt="" loading="lazy" />
                    </div>
                  </div>
                  <div
                    className="fnode"
                    data-id="gps"
                    style={{ gridArea: "gps", "--st": "4" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <rect
                        x="9"
                        y="9"
                        width="6"
                        height="6"
                        rx="1"
                        transform="rotate(45 12 12)"
                      />
                      <path d="M6.5 6.5l-3-3M4.5 8.5l4-4M17.5 17.5l3 3M15.5 19.5l4-4M5 19a6 6 0 0 0 4-1.5" />
                    </svg>
                    <small>{T("dataNetworks.s013")}</small>
                  </div>
                </div>
              </div>
              {/* /fm:mpls.jpg */}
            </div>
            <div>
              <h2 className="rv">MPLS (Multiprotocol Label Switching)</h2>
              <ul className="checks" style={{ marginTop: "26px" }}>
                <li className="rv">
                  <b>{T("dataNetworks.s014")}</b> {T("dataNetworks.s015")}
                </li>
                <li className="rv">
                  <b>{T("dataNetworks.s016")}</b> {T("dataNetworks.s017")}
                </li>
                <li className="rv">
                  <b>{T("dataNetworks.s018")}</b> {T("dataNetworks.s019")}
                </li>
                <li className="rv">
                  <b>{T("dataNetworks.s020")}</b> {T("dataNetworks.s021")}
                </li>
                <li className="rv">
                  <b>{T("dataNetworks.s022")}</b> {T("dataNetworks.s023")}
                </li>
              </ul>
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
