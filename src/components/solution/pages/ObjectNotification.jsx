"use client";
// /solution/promyshlennaya-svyaz/opoveshchenie  ←  ZIP: 03. Объектовое и локальное оповещение
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgAr25 from "../../../../assets/png/solution/ar25.png";
import imgC1 from "../../../../assets/png/solution/c1.svg";
import imgDTransport from "../../../../assets/png/solution/d-transport.jpg";
import imgDwex from "../../../../assets/png/solution/dwex.png";
import imgFPanel2 from "../../../../assets/png/solution/f-panel2.png";
import imgGostS from "../../../../assets/png/solution/gost-s.png";
import imgLight from "../../../../assets/png/solution/light.png";
import imgMonitors from "../../../../assets/png/solution/monitors.png";
import imgOtc from "../../../../assets/png/solution/otc.jpg";
import imgPAudio from "../../../../assets/png/solution/p-audio.png";
import imgPad from "../../../../assets/png/solution/pad.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgStorage from "../../../../assets/png/solution/storage.png";
import imgSw3 from "../../../../assets/png/solution/sw3.jpg";
import imgSwitches from "../../../../assets/png/solution/switches.png";
import useSolutionT from "../useSolutionT";

export default function ObjectNotification() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c028"), href: "/solution#dir-1" },
          { label: T("objectNotification.s001") },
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
              <h1>{T("objectNotification.s001")}</h1>
              <p className="phero__sub">{T("objectNotification.s002")}</p>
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
              <i /> <img src={imgAr25.src} alt="" />
            </div>
          </div>
        </section>
        {/* ===== Armtel ===== */}
        <section className="intro">
          <div className="wrap intro__grid">
            <div className="rv">
              <p className="eyebrow">
                <span className="dot" />
                Armtel
              </p>
              <h2 style={{ marginTop: "16px" }}>{T("common.c031")}</h2>
            </div>
            <ul className="checks">
              <li className="rv">{T("common.c032")}</li>
              <li className="rv">{T("common.c033")}</li>
            </ul>
          </div>
        </section>
        {/* ===== Условия ===== */}
        <section className="cond">
          <div className="wrap">
            <h3 className="rv">{T("common.c034")}</h3>
            <div className="cond__grid">
              <div className="cond__card cond--ex rv">
                <div className="cond__fx" aria-hidden="true">
                  <b />
                  <i
                    style={{ "--a": "12deg", "--t": "1.60s", "--dl": "0.00s" }}
                  />
                  <i
                    style={{ "--a": "57deg", "--t": "1.95s", "--dl": "-0.27s" }}
                  />
                  <i
                    style={{
                      "--a": "102deg",
                      "--t": "2.30s",
                      "--dl": "-0.54s",
                    }}
                  />
                  <i
                    style={{
                      "--a": "147deg",
                      "--t": "1.60s",
                      "--dl": "-0.81s",
                    }}
                  />
                  <i
                    style={{
                      "--a": "192deg",
                      "--t": "1.95s",
                      "--dl": "-1.08s",
                    }}
                  />
                  <i
                    style={{
                      "--a": "237deg",
                      "--t": "2.30s",
                      "--dl": "-1.35s",
                    }}
                  />
                  <i
                    style={{
                      "--a": "282deg",
                      "--t": "1.60s",
                      "--dl": "-1.62s",
                    }}
                  />
                  <i
                    style={{
                      "--a": "327deg",
                      "--t": "1.95s",
                      "--dl": "-1.89s",
                    }}
                  />
                  <span className="ph">
                    <img src={imgDwex.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <p>{T("common.c035")}</p>
                <small>{T("common.c036")}</small>
              </div>
              <div className="cond__card cond--chem rv">
                <div className="cond__fx" aria-hidden="true">
                  <i
                    style={{
                      "--x": "6%",
                      "--s": "14px",
                      "--t": "5s",
                      "--dl": "0.0s",
                    }}
                  />
                  <i
                    style={{
                      "--x": "17%",
                      "--s": "22px",
                      "--t": "7s",
                      "--dl": "-0.9s",
                    }}
                  />
                  <i
                    style={{
                      "--x": "28%",
                      "--s": "10px",
                      "--t": "4.5s",
                      "--dl": "-1.8s",
                    }}
                  />
                  <i
                    style={{
                      "--x": "39%",
                      "--s": "28px",
                      "--t": "8s",
                      "--dl": "-2.7s",
                    }}
                  />
                  <i
                    style={{
                      "--x": "50%",
                      "--s": "16px",
                      "--t": "6s",
                      "--dl": "-3.6s",
                    }}
                  />
                  <i
                    style={{
                      "--x": "61%",
                      "--s": "12px",
                      "--t": "5.5s",
                      "--dl": "-4.5s",
                    }}
                  />
                  <i
                    style={{
                      "--x": "72%",
                      "--s": "24px",
                      "--t": "7.5s",
                      "--dl": "-5.4s",
                    }}
                  />
                  <i
                    style={{
                      "--x": "83%",
                      "--s": "18px",
                      "--t": "6.5s",
                      "--dl": "-6.3s",
                    }}
                  />
                  <i
                    style={{
                      "--x": "94%",
                      "--s": "10px",
                      "--t": "4s",
                      "--dl": "-7.2s",
                    }}
                  />
                  <span className="ph">
                    <img src={imgLight.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <p>{T("common.c037")}</p>
                <small>{T("common.c038")}</small>
              </div>
              <div className="cond__card cond--ip rv">
                <div className="cond__fx" aria-hidden="true">
                  <i style={{ "--x": "3%", "--t": "0.9s", "--dl": "0.00s" }} />
                  <i
                    style={{ "--x": "10%", "--t": "1.2s", "--dl": "-0.21s" }}
                  />
                  <i style={{ "--x": "17%", "--t": "1s", "--dl": "-0.42s" }} />
                  <i
                    style={{ "--x": "24%", "--t": "1.4s", "--dl": "-0.63s" }}
                  />
                  <i
                    style={{ "--x": "31%", "--t": "0.8s", "--dl": "-0.84s" }}
                  />
                  <i
                    style={{ "--x": "38%", "--t": "1.1s", "--dl": "-1.05s" }}
                  />
                  <i
                    style={{ "--x": "45%", "--t": "1.3s", "--dl": "-1.26s" }}
                  />
                  <i
                    style={{ "--x": "52%", "--t": "0.95s", "--dl": "-1.47s" }}
                  />
                  <i
                    style={{ "--x": "59%", "--t": "1.25s", "--dl": "-1.68s" }}
                  />
                  <i
                    style={{ "--x": "66%", "--t": "1.05s", "--dl": "-1.89s" }}
                  />
                  <i
                    style={{ "--x": "73%", "--t": "0.85s", "--dl": "-2.10s" }}
                  />
                  <i
                    style={{ "--x": "80%", "--t": "1.35s", "--dl": "-2.31s" }}
                  />
                  <i style={{ "--x": "87%", "--t": "1s", "--dl": "-2.52s" }} />
                  <i
                    style={{ "--x": "94%", "--t": "1.15s", "--dl": "-2.73s" }}
                  />
                  <span className="ph">
                    <img src={imgAr25.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <p>{T("common.c039")}</p>
                <small>{T("common.c040")}</small>
              </div>
              <div className="cond__card cond--noise rv">
                <div className="cond__fx" aria-hidden="true">
                  <u>
                    <i
                      style={{
                        "--h": "1.00",
                        "--t": "0.55s",
                        "--dl": "0.0s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.96",
                        "--t": "0.79s",
                        "--dl": "-0.3s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.92",
                        "--t": "1.03s",
                        "--dl": "-0.6s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.88",
                        "--t": "0.67s",
                        "--dl": "-0.9s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.84",
                        "--t": "0.91s",
                        "--dl": "-0.2s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.81",
                        "--t": "0.55s",
                        "--dl": "-0.5s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.77",
                        "--t": "0.79s",
                        "--dl": "-0.8s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.73",
                        "--t": "1.03s",
                        "--dl": "-0.1s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.69",
                        "--t": "0.67s",
                        "--dl": "-0.4s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.65",
                        "--t": "0.91s",
                        "--dl": "-0.7s",
                        "--c": "#FF8A3D",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.61",
                        "--t": "0.55s",
                        "--dl": "0.0s",
                        "--c": "#FFD166",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.57",
                        "--t": "0.79s",
                        "--dl": "-0.3s",
                        "--c": "#FFD166",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.53",
                        "--t": "1.03s",
                        "--dl": "-0.6s",
                        "--c": "#FFD166",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.49",
                        "--t": "0.67s",
                        "--dl": "-0.9s",
                        "--c": "#FFD166",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.46",
                        "--t": "0.91s",
                        "--dl": "-0.2s",
                        "--c": "#FFD166",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.42",
                        "--t": "0.55s",
                        "--dl": "-0.5s",
                        "--c": "#FFD166",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.38",
                        "--t": "0.79s",
                        "--dl": "-0.8s",
                        "--c": "#FFD166",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.34",
                        "--t": "1.03s",
                        "--dl": "-0.1s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.30",
                        "--t": "0.67s",
                        "--dl": "-0.4s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.26",
                        "--t": "0.91s",
                        "--dl": "-0.7s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.22",
                        "--t": "0.55s",
                        "--dl": "0.0s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.18",
                        "--t": "0.79s",
                        "--dl": "-0.3s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.14",
                        "--t": "1.03s",
                        "--dl": "-0.6s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.11",
                        "--t": "0.67s",
                        "--dl": "-0.9s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.08",
                        "--t": "0.91s",
                        "--dl": "-0.2s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.08",
                        "--t": "0.55s",
                        "--dl": "-0.5s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.08",
                        "--t": "0.79s",
                        "--dl": "-0.8s",
                        "--c": "#00C263",
                      }}
                    />
                    <i
                      style={{
                        "--h": "0.08",
                        "--t": "1.03s",
                        "--dl": "-0.1s",
                        "--c": "#00C263",
                      }}
                    />
                  </u>
                  <span className="ph">
                    <img src={imgPad.src} alt="" />
                  </span>
                </div>
                <em>04</em>
                <p>{T("common.c041")}</p>
                <small>{T("common.c042")}</small>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Локальная система оповещения ===== */}
        <section className="feat">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              {/* fm:otc.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g fmap--wide"
                  data-links="do<>hub;hub>ter;hub>ceh;hub>sou;hub<>bus;ops>bus;ras>bus"
                  style={{
                    gridTemplateColumns: "1fr 1fr 1fr auto 1fr",
                    gridTemplateAreas:
                      "'do do do bus ops' 'hub hub hub bus ops' 'ter ceh sou bus ras'",
                    "--minw": "640px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgOtc.src}
                    data-cap={T("objectNotification.s003")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode fnode--core"
                    data-id="do"
                    style={{ gridArea: "do", "--st": "0" }}
                  >
                    <img src={imgPad.src} alt="" loading="lazy" />
                    <span>{T("common.c047")}</span>
                  </div>
                  <div
                    className="fnode fnode--hub"
                    data-id="hub"
                    style={{ gridArea: "hub", "--st": "1" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="12" cy="12" r="3" />
                      <circle cx="4" cy="5" r="1.5" />
                      <circle cx="20" cy="5" r="1.5" />
                      <circle cx="4" cy="19" r="1.5" />
                      <circle cx="20" cy="19" r="1.5" />
                      <path d="M9.8 9.9L5.2 6M14.2 9.9L18.8 6M9.8 14.1L5.2 18M14.2 14.1L18.8 18" />
                    </svg>
                  </div>
                  <div
                    className="fnode"
                    data-id="ter"
                    style={{ gridArea: "ter", "--st": "2" }}
                  >
                    <img src={imgPAudio.src} alt="" loading="lazy" />
                    <span>{T("common.c048")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="ceh"
                    style={{ gridArea: "ceh", "--st": "2" }}
                  >
                    <img src={imgPAudio.src} alt="" loading="lazy" />
                    <span>{T("common.c049")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="sou"
                    style={{ gridArea: "sou", "--st": "2" }}
                  >
                    <img src={imgPAudio.src} alt="" loading="lazy" />
                    <span>{T("common.c050")}</span>
                  </div>
                  <div
                    className="fnode fnode--bus"
                    data-id="bus"
                    style={{ gridArea: "bus", "--st": "2" }}
                  >
                    <span>{T("common.c044")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="ops"
                    style={{ gridArea: "ops", "--st": "3" }}
                  >
                    <img src={imgFPanel2.src} alt="" loading="lazy" />
                    <span>{T("common.c051")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="ras"
                    style={{ gridArea: "ras", "--st": "3" }}
                  >
                    <img src={imgSwitches.src} alt="" loading="lazy" />
                    <span>{T("common.c052")}</span>
                  </div>
                </div>
              </div>
              {/* /fm:otc.jpg */}
            </div>
            <div>
              <h3 className="rv">{T("objectNotification.s004")}</h3>
              <p className="feat__lead rv">{T("objectNotification.s005")}</p>
              <ul className="checks">
                <li className="rv">
                  <b>{T("common.c045")}</b> {T("common.c046")}
                </li>
                <li className="rv">
                  <b>{T("objectNotification.s006")}</b>{" "}
                  {T("objectNotification.s007")}
                </li>
                <li className="rv">
                  <b>{T("objectNotification.s008")}</b>{" "}
                  {T("objectNotification.s009")}
                </li>
                <li className="rv">
                  <b>{T("objectNotification.s010")}</b>{" "}
                  {T("objectNotification.s011")}
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Армтел-Инфо ===== */}
        <section className="feat feat--flip feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--r">
              {/* fm:sw3.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g fmap--wide"
                  data-links="ras-srv;pult<>srv;l1>pult;l1>lan;srv-l2;l2>lan;l3>srv;l3>plc;lan<>ics;ics-desk;desk-wp;lan>acm;acm>amp;amp>lcu;lcu>plc!v;plc>sir"
                  style={{
                    gridTemplateColumns: ".8fr 1.3fr 1.5fr auto 1fr 1fr 1fr",
                    gridTemplateAreas:
                      "'e1 e1 e1 e1 ttl ttl ttl' 'ras pult l1 lan ics desk wp' 'ras srv l2 lan acm amp lcu' 'ras srv l3 lan plc sir e2'",
                    "--minw": "980px",
                    "--gy": "30px",
                    "--gx": "30px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgSw3.src}
                    data-cap={T("objectNotification.s012")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode fnode--ttl"
                    data-id="ttl"
                    style={{ gridArea: "ttl", "--st": "0" }}
                  >
                    <span>{T("objectNotification.s013")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="ras"
                    style={{ gridArea: "ras", "--st": "0" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 10v11M8 21h8M7.5 5.5a6.5 6.5 0 0 0 0 9M16.5 5.5a6.5 6.5 0 0 1 0 9" />
                      <circle cx="12" cy="10" r="1.5" />
                    </svg>
                    <span>{T("common.c052")}</span>
                    <small>{T("objectNotification.s014")}</small>
                  </div>
                  <div
                    className="fnode fnode--zone"
                    data-id="pult"
                    style={{ gridArea: "pult", "--st": "1" }}
                  >
                    <span>{T("objectNotification.s015")}</span>
                    <div className="fnode__pics">
                      <img src={imgMonitors.src} alt="" loading="lazy" />
                      <img src={imgPad.src} alt="" loading="lazy" />
                    </div>
                    <small>{T("objectNotification.s016")}</small>
                  </div>
                  <div
                    className="fnode"
                    data-id="srv"
                    style={{ gridArea: "srv", "--st": "1" }}
                  >
                    <img src={imgStorage.src} alt="" loading="lazy" />
                    <span>{T("objectNotification.s017")}</span>
                  </div>
                  <div
                    className="fnode fnode--txt"
                    data-id="l1"
                    style={{ gridArea: "l1", "--st": "2" }}
                  >
                    <span>ARMTEL IPN</span>
                    <small>{T("objectNotification.s018")}</small>
                  </div>
                  <div
                    className="fnode fnode--txt"
                    data-id="l2"
                    style={{ gridArea: "l2", "--st": "2" }}
                  >
                    <span>ARMTEL IPN (multicast)</span>
                    <small>{T("objectNotification.s019")}</small>
                  </div>
                  <div
                    className="fnode fnode--txt"
                    data-id="l3"
                    style={{ gridArea: "l3", "--st": "2" }}
                  >
                    <span>MODBUS TCP</span>
                    <small>{T("objectNotification.s020")}</small>
                  </div>
                  <div
                    className="fnode fnode--bus"
                    data-id="lan"
                    style={{ gridArea: "lan", "--st": "3" }}
                  >
                    <span>LAN</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="ics"
                    style={{ gridArea: "ics", "--st": "4" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="5" y="3" width="14" height="18" rx="2" />
                      <path d="M8 7h8M8 11h8M8 17h2" />
                    </svg>
                    <span>ARMTEL ICS</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="desk"
                    style={{ gridArea: "desk", "--st": "4" }}
                  >
                    <img src={imgPad.src} alt="" loading="lazy" />
                    <span>DESKTOP stations IPN</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="wp"
                    style={{ gridArea: "wp", "--st": "4" }}
                  >
                    <img src={imgDwex.src} alt="" loading="lazy" />
                    <span>WP\Ex stations IPN</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="acm"
                    style={{ gridArea: "acm", "--st": "4" }}
                  >
                    <img src={imgAr25.src} alt="" loading="lazy" />
                    <span>ACM-IP2.1</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="amp"
                    style={{ gridArea: "amp", "--st": "5" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="5" width="18" height="14" rx="2" />
                      <path d="M9 9l7 3-7 3z" />
                    </svg>
                    <span>AMP</span>
                    <small>250W · 100V</small>
                  </div>
                  <div
                    className="fnode"
                    data-id="lcu"
                    style={{ gridArea: "lcu", "--st": "5" }}
                  >
                    <img src={imgPAudio.src} alt="" loading="lazy" />
                    <span>LCU</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="plc"
                    style={{ gridArea: "plc", "--st": "5" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="4" y="6" width="16" height="12" rx="2" />
                      <path d="M8 6V3M12 6V3M16 6V3M8 21v-3M12 21v-3M16 21v-3M8 12h8" />
                    </svg>
                    <span>PLC</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="sir"
                    style={{ gridArea: "sir", "--st": "6" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M6 18v-5a6 6 0 0 1 12 0v5M4 18h16v3H4zM12 3V1.5M4.5 6l-1-1M19.5 6l1-1" />
                    </svg>
                    <span>SIREN</span>
                  </div>
                </div>
              </div>
              {/* /fm:sw3.jpg */}
            </div>
            <div>
              <h3 className="rv">{T("objectNotification.s021")}</h3>
              <p className="feat__lead rv">{T("objectNotification.s022")}</p>
              <ul className="checks">
                <li className="rv">
                  <b>{T("objectNotification.s023")}</b>{" "}
                  {T("objectNotification.s024")}
                </li>
                <li className="rv">
                  <b>{T("objectNotification.s025")}</b>{" "}
                  {T("objectNotification.s026")}
                </li>
                <li className="rv">
                  <b>{T("objectNotification.s027")}</b>{" "}
                  {T("objectNotification.s028")}
                </li>
                <li className="rv">
                  <b>{T("objectNotification.s029")}</b>{" "}
                  {T("objectNotification.s030")}
                </li>
                <li className="rv">
                  <b>{T("objectNotification.s010")}</b>{" "}
                  {T("objectNotification.s011")}
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Регуляторы ===== */}
        <section className="reg">
          <div className="wrap">
            <div className="reg__box">
              <div className="reg__head rv">
                <svg
                  className="reg__shield"
                  viewBox="0 0 64 64"
                  aria-hidden="true"
                >
                  <path d="M32 5l22 8v17c0 14-9 24-22 29C19 54 10 44 10 30V13z" />
                  <path className="tick" d="M21 32l8 8 15-17" />
                </svg>
                <h4>{T("objectNotification.s031")}</h4>
              </div>
              <div className="reg__grid">
                <article className="doc rv">
                  <div className="doc__top">
                    <img src={imgGostS.src} alt="" loading="lazy" />
                    <span>{T("common.c053")}</span>
                  </div>
                  <p>
                    <b>{T("common.c054")}</b> {T("common.c055")}
                  </p>
                  <svg
                    className="doc__stamp"
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="arc"
                        d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"
                      />
                    </defs>
                    <circle cx="60" cy="60" r="56" />
                    <circle cx="60" cy="60" r="34" />
                    <text>
                      <textPath href="#arc">{T("common.c056")}</textPath>
                    </text>
                    <path className="tick" d="M44 61l11 11 22-24" />
                  </svg>
                </article>
                <article className="doc rv">
                  <div className="doc__top">
                    <img src={imgGostS.src} alt="" loading="lazy" />
                    <span>{T("common.decree")}</span>
                  </div>
                  <p>
                    <b>{T("common.c057")}</b> {T("common.c058")}
                  </p>
                  <svg
                    className="doc__stamp"
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="arc"
                        d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"
                      />
                    </defs>
                    <circle cx="60" cy="60" r="56" />
                    <circle cx="60" cy="60" r="34" />
                    <text>
                      <textPath href="#arc">{T("common.c056")}</textPath>
                    </text>
                    <path className="tick" d="M44 61l11 11 22-24" />
                  </svg>
                </article>
                <article className="doc rv">
                  <div className="doc__top">
                    <img src={imgGostS.src} alt="" loading="lazy" />
                    <span>{T("common.c059")}</span>
                  </div>
                  <p>
                    <b>{T("common.c060")}</b> {T("common.c061")}
                  </p>
                  <svg
                    className="doc__stamp"
                    viewBox="0 0 120 120"
                    aria-hidden="true"
                  >
                    <defs>
                      <path
                        id="arc"
                        d="M60 60m-44 0a44 44 0 1 1 88 0a44 44 0 1 1-88 0"
                      />
                    </defs>
                    <circle cx="60" cy="60" r="56" />
                    <circle cx="60" cy="60" r="34" />
                    <text>
                      <textPath href="#arc">{T("common.c056")}</textPath>
                    </text>
                    <path className="tick" d="M44 61l11 11 22-24" />
                  </svg>
                </article>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Оборудование ===== */}
        <section className="gear">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("common.c062")}
              </p>
              <h2>{T("common.c063")}</h2>
            </header>
            <div className="gear__grid">
              <article className="pcard rv">
                <div className="pcard__stage">
                  <span className="pcard__no">01</span>
                  <img
                    src={imgDwex.src}
                    alt={T("common.c064")}
                    loading="lazy"
                  />
                </div>
                <div className="pcard__body">
                  <h4>{T("common.c064")}</h4>
                  <p className="pcard__ex">
                    <img src={imgC1.src} alt="" />
                    {T("objectNotification.s032")}
                  </p>
                  <ul className="pcard__specs">
                    <li>
                      <b>{T("common.c065")}</b>
                      {T("common.c066")}
                    </li>
                    <li>
                      <b>{T("common.c067")}</b>
                      {T("common.c068")}
                    </li>
                    <li>
                      <b>{T("common.c069")}</b>
                      {T("common.c070")}
                    </li>
                    <li>
                      <b>{T("objectNotification.s033")}</b>
                      {T("objectNotification.s034")}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="pcard rv">
                <div className="pcard__stage">
                  <span className="pcard__no">02</span>
                  <img
                    src={imgAr25.src}
                    alt={T("common.c071")}
                    loading="lazy"
                  />
                </div>
                <div className="pcard__body">
                  <h4>{T("common.c071")}</h4>
                  <p className="pcard__ex">
                    <img src={imgC1.src} alt="" />
                    {T("objectNotification.s035")}
                  </p>
                  <ul className="pcard__specs">
                    <li>
                      <b>{T("objectNotification.s036")}</b>
                      {T("objectNotification.s037")}
                    </li>
                    <li>
                      <b>{T("objectNotification.s038")}</b>
                      {T("objectNotification.s039")}
                    </li>
                    <li>
                      <b>{T("common.c069")}</b>
                      {T("objectNotification.s040")}
                    </li>
                    <li>
                      <b>{T("common.c072")}</b>
                      {T("objectNotification.s041")}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="pcard rv">
                <div className="pcard__stage">
                  <span className="pcard__no">03</span>
                  <img src={imgPad.src} alt={T("common.c073")} loading="lazy" />
                </div>
                <div className="pcard__body">
                  <h4>{T("common.c073")}</h4>
                  <p className="pcard__tags">
                    <span>{T("objectNotification.s042")}</span>
                    <span>{T("objectNotification.s043")}</span>
                    <span>{T("objectNotification.s044")}</span>
                  </p>
                  <ul className="pcard__specs">
                    <li>
                      <b>{T("common.c069")}</b>
                      {T("objectNotification.s045")}
                    </li>
                    <li>
                      <b>{T("common.c074")}</b>
                      {T("objectNotification.s046")}
                    </li>
                    <li>
                      <b>{T("common.c075")}</b>
                      {T("objectNotification.s047")}
                    </li>
                    <li>
                      <b>{T("common.c076")}</b>
                      {T("objectNotification.s048")}
                    </li>
                  </ul>
                </div>
              </article>
              <article className="pcard rv">
                <div className="pcard__stage">
                  <span className="pcard__no">04</span>
                  <img
                    src={imgLight.src}
                    alt={T("common.c077")}
                    loading="lazy"
                  />
                </div>
                <div className="pcard__body">
                  <h4>{T("common.c077")}</h4>
                  <p className="pcard__tags">
                    <span>{T("objectNotification.s049")}</span>
                    <span>{T("objectNotification.s050")}</span>
                    <span>{T("objectNotification.s051")}</span>
                  </p>
                  <ul className="pcard__specs">
                    <li>
                      <b>{T("objectNotification.s052")}</b>
                      {T("objectNotification.s053")}
                    </li>
                    <li>
                      <b>{T("objectNotification.s054")}</b>
                      {T("objectNotification.s055")}
                    </li>
                    <li>
                      <b>{T("common.c069")}</b>
                      {T("objectNotification.s056")}
                    </li>
                    <li>
                      <b>{T("objectNotification.s057")}</b>
                      {T("objectNotification.s058")}
                    </li>
                  </ul>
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
