"use client";
// /solution/infrastruktura/bshpd-i-rrl  ←  ZIP: 16. Беспроводной широкополосный доступ и радиорелейная линия
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgB1 from "../../../../assets/png/solution/b1.jpg";
import imgB2 from "../../../../assets/png/solution/b2.jpg";
import imgB3 from "../../../../assets/png/solution/b3.jpg";
import imgBridge from "../../../../assets/png/solution/bridge.png";
import imgCDisp from "../../../../assets/png/solution/c-disp.jpg";
import imgCKp3 from "../../../../assets/png/solution/c-kp3.jpg";
import imgCPump from "../../../../assets/png/solution/c-pump.jpg";
import imgCServer from "../../../../assets/png/solution/c-server.jpg";
import imgCTower from "../../../../assets/png/solution/c-tower.jpg";
import imgCTower2 from "../../../../assets/png/solution/c-tower2.jpg";
import imgCyber from "../../../../assets/png/solution/cyber.png";
import imgD1 from "../../../../assets/png/solution/d-1.jpg";
import imgMonitors from "../../../../assets/png/solution/monitors.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgRrl from "../../../../assets/png/solution/rrl.jpg";
import useSolutionT from "../useSolutionT";

export default function WirelessBroadband() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c003"), href: "/solution#dir-4" },
          { label: T("common.c023") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--rrl">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgD1.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("common.c023")}</h1>
              <p className="phero__sub">{T("wirelessBroadband.s001")}</p>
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
                <img src={imgBridge.src} alt="" />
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
            <div className="cond__grid cond__grid--3">
              <div className="cond__card cond--ring rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgBridge.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <h3>{T("wirelessBroadband.s002")}</h3>
                <p className="cond__txt">{T("wirelessBroadband.s003")}</p>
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
                <em>02</em>
                <h3>{T("common.c140")}</h3>
                <p className="cond__txt">{T("common.c141")}</p>
              </div>
              <div className="cond__card cond--link cond--pass rv">
                <div className="cond__fx" aria-hidden="true">
                  <u />
                  <i style={{ "--dl": "0.00s" }} />
                  <i style={{ "--dl": "-0.75s" }} />
                  <i style={{ "--dl": "-1.50s" }} />
                  <i style={{ "--dl": "-2.25s" }} />
                  <span className="ph">
                    <img src={imgCyber.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <h3>{T("wirelessBroadband.s004")}</h3>
              </div>
            </div>
          </div>
        </section>
        {/* ===== РРЛ ===== */}
        <section className="feat feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              {/* fm:rrl.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g"
                  data-links="scada-eth;cpd-eth;disp-eth;eth-bs;bs-kp1;bs-kp2;bs-kp3"
                  style={{
                    gridTemplateColumns: "1.1fr auto 1.1fr 1fr",
                    gridTemplateAreas:
                      "'scada eth bs kp1' 'cpd eth bs kp2' 'disp eth bs kp3' 'e1 e1 e1 pipe'",
                    "--minw": "600px",
                    "--gy": "26px",
                    "--gx": "40px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgRrl.src}
                    data-cap={T("wirelessBroadband.s005")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode fnode--blend"
                    data-id="scada"
                    style={{ gridArea: "scada", "--st": "0" }}
                  >
                    <img src={imgCServer.src} alt="" loading="lazy" />
                    <span>{T("wirelessBroadband.s006")}</span>
                  </div>
                  <div
                    className="fnode fnode--blend"
                    data-id="cpd"
                    style={{ gridArea: "cpd", "--st": "0" }}
                  >
                    <img src={imgCServer.src} alt="" loading="lazy" />
                    <span>{T("wirelessBroadband.s007")}</span>
                  </div>
                  <div
                    className="fnode fnode--blend"
                    data-id="disp"
                    style={{ gridArea: "disp", "--st": "0" }}
                  >
                    <img src={imgCDisp.src} alt="" loading="lazy" />
                    <span>{T("wirelessBroadband.s008")}</span>
                  </div>
                  <div
                    className="fnode fnode--bus"
                    data-id="eth"
                    style={{ gridArea: "eth", "--st": "1" }}
                  >
                    <span>Ethernet</span>
                  </div>
                  <div
                    className="fnode fnode--blend fnode--tall fnode--core"
                    data-id="bs"
                    style={{ gridArea: "bs", "--st": "2" }}
                  >
                    <img src={imgCTower.src} alt="" loading="lazy" />
                  </div>
                  <div
                    className="fnode fnode--blend"
                    data-id="kp1"
                    style={{ gridArea: "kp1", "--st": "3" }}
                  >
                    <img src={imgCKp3.src} alt="" loading="lazy" />
                    <span>{T("wirelessBroadband.s009")}</span>
                  </div>
                  <div
                    className="fnode fnode--blend"
                    data-id="kp2"
                    style={{ gridArea: "kp2", "--st": "3" }}
                  >
                    <img src={imgCKp3.src} alt="" loading="lazy" />
                  </div>
                  <div
                    className="fnode fnode--blend"
                    data-id="kp3"
                    style={{ gridArea: "kp3", "--st": "3" }}
                  >
                    <img src={imgCKp3.src} alt="" loading="lazy" />
                  </div>
                  <div
                    className="fnode fnode--txt"
                    data-id="pipe"
                    style={{ gridArea: "pipe", "--st": "4" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M2 14h20M2 18.5h20M8 14v4.5M16 14v4.5M12 14V8M8.5 8h7" />
                    </svg>
                    <span>{T("wirelessBroadband.s010")}</span>
                  </div>
                </div>
              </div>
              {/* /fm:rrl.jpg */}
            </div>
            <div>
              <h2 className="rv">{T("wirelessBroadband.s005")}</h2>
              <p className="feat__lead rv">{T("wirelessBroadband.s011")}</p>
              <ul className="checks">
                <li className="rv">{T("wirelessBroadband.s012")}</li>
                <li className="rv">{T("wirelessBroadband.s013")}</li>
                <li className="rv">{T("wirelessBroadband.s014")}</li>
                <li className="rv">{T("wirelessBroadband.s015")}</li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== БШПД ===== */}
        <section className="kcat kcat--top0 lsys">
          <div className="wrap">
            <header className="shead rv">
              <h2>{T("wirelessBroadband.s016")}</h2>
              <p>{T("wirelessBroadband.s017")}</p>
            </header>
            <ul className="checks checks--grid" style={{ marginTop: "0" }}>
              <li className="rv">{T("wirelessBroadband.s018")}</li>
              <li className="rv">{T("wirelessBroadband.s019")}</li>
              <li className="rv">{T("wirelessBroadband.s020")}</li>
              <li className="rv">{T("wirelessBroadband.s021")}</li>
            </ul>
            <div className="sfigs">
              <figure className="sfig rv">
                {/* fm:b1.jpg */}
                <div className="fscroll">
                  <div
                    className="fmap fmap--g fmap--wide"
                    data-links="scada-eth;cpd-eth;disp-eth;eth-bs;bs-kp1;bs-kp2;bs-kp3"
                    style={{
                      gridTemplateColumns: "1.1fr auto 1.1fr 1fr",
                      gridTemplateAreas:
                        "'scada eth bs kp1' 'cpd eth bs kp2' 'disp eth bs kp3'",
                      "--minw": "640px",
                      "--gy": "26px",
                      "--gx": "60px",
                    }}
                  >
                    <svg className="fmap__wires" aria-hidden="true" />{" "}
                    <button
                      className="fmap__orig"
                      type="button"
                      data-zoom={imgB1.src}
                      data-cap={T("wirelessBroadband.s022")}
                      aria-label={T("common.c043")}
                    />
                    <div
                      className="fnode fnode--blend"
                      data-id="scada"
                      style={{ gridArea: "scada", "--st": "0" }}
                    >
                      <img src={imgCServer.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s006")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="cpd"
                      style={{ gridArea: "cpd", "--st": "0" }}
                    >
                      <img src={imgCServer.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s007")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="disp"
                      style={{ gridArea: "disp", "--st": "0" }}
                    >
                      <img src={imgCDisp.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s008")}</span>
                    </div>
                    <div
                      className="fnode fnode--bus"
                      data-id="eth"
                      style={{ gridArea: "eth", "--st": "1" }}
                    >
                      <span>Ethernet</span>
                    </div>
                    <div
                      className="fnode fnode--blend fnode--tall fnode--core"
                      data-id="bs"
                      style={{ gridArea: "bs", "--st": "2" }}
                    >
                      <img src={imgCTower.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s023")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="kp1"
                      style={{ gridArea: "kp1", "--st": "3" }}
                    >
                      <img src={imgCKp3.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s009")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="kp2"
                      style={{ gridArea: "kp2", "--st": "3" }}
                    >
                      <img src={imgCKp3.src} alt="" loading="lazy" />
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="kp3"
                      style={{ gridArea: "kp3", "--st": "3" }}
                    >
                      <img src={imgCKp3.src} alt="" loading="lazy" />
                    </div>
                  </div>
                </div>
                {/* /fm:b1.jpg */}
                <figcaption>{T("wirelessBroadband.s022")}</figcaption>
              </figure>
              <figure className="sfig rv">
                <button
                  className="zoom"
                  type="button"
                  data-zoom={imgB2.src}
                  data-cap={T("wirelessBroadband.s024")}
                >
                  <img
                    src={imgB2.src}
                    alt={T("wirelessBroadband.s024")}
                    loading="lazy"
                  />
                  <span className="sweep" />
                </button>
                <figcaption>{T("wirelessBroadband.s024")}</figcaption>
              </figure>
              <figure className="sfig rv">
                {/* fm:b3.jpg */}
                <div className="fscroll">
                  <div
                    className="fmap fmap--g"
                    data-links="bs-kp;bs-o1;bs-o2;bs-o3;bs-o4"
                    style={{
                      gridTemplateColumns: "1fr 1fr 1fr",
                      gridTemplateAreas: "'o1 kp o2' 'o3 bs o4'",
                      "--minw": "480px",
                      "--gy": "40px",
                      "--gx": "40px",
                    }}
                  >
                    <svg className="fmap__wires" aria-hidden="true" />{" "}
                    <button
                      className="fmap__orig"
                      type="button"
                      data-zoom={imgB3.src}
                      data-cap={T("wirelessBroadband.s025")}
                      aria-label={T("common.c043")}
                    />
                    <div
                      className="fnode fnode--blend"
                      data-id="o1"
                      style={{ gridArea: "o1", "--st": "2" }}
                    >
                      <img src={imgCPump.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s026")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="kp"
                      style={{ gridArea: "kp", "--st": "1" }}
                    >
                      <img src={imgCKp3.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s009")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="o2"
                      style={{ gridArea: "o2", "--st": "2" }}
                    >
                      <img src={imgCPump.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s026")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="o3"
                      style={{ gridArea: "o3", "--st": "3" }}
                    >
                      <img src={imgCPump.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s026")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend fnode--tall fnode--core"
                      data-id="bs"
                      style={{ gridArea: "bs", "--st": "0" }}
                    >
                      <img src={imgCTower2.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s023")}</span>
                    </div>
                    <div
                      className="fnode fnode--blend"
                      data-id="o4"
                      style={{ gridArea: "o4", "--st": "3" }}
                    >
                      <img src={imgCPump.src} alt="" loading="lazy" />
                      <span>{T("wirelessBroadband.s026")}</span>
                    </div>
                  </div>
                </div>
                {/* /fm:b3.jpg */}
                <figcaption>{T("wirelessBroadband.s025")}</figcaption>
              </figure>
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
