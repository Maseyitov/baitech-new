"use client";
// /solution/sistemy-bezopasnosti/opoveshchenie-evakuatsiya  ←  ZIP: 06. Пожарная сигнализация и автоматизация систем противопожарной защиты (АПС)
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgAlarmw from "../../../../assets/png/solution/alarmw.png";
import imgFFlame from "../../../../assets/png/solution/f-flame.png";
import imgFGasalarm from "../../../../assets/png/solution/f-gasalarm.png";
import imgFGasctl from "../../../../assets/png/solution/f-gasctl.png";
import imgFHeat from "../../../../assets/png/solution/f-heat.png";
import imgFMcp from "../../../../assets/png/solution/f-mcp.png";
import imgFMulti from "../../../../assets/png/solution/f-multi.png";
import imgFPanel2 from "../../../../assets/png/solution/f-panel2.png";
import imgFSmoke from "../../../../assets/png/solution/f-smoke.png";
import imgFSounder2 from "../../../../assets/png/solution/f-sounder2.png";
import imgFire1 from "../../../../assets/png/solution/fire1.jpg";
import imgFire2 from "../../../../assets/png/solution/fire2.jpg";
import imgPPhone from "../../../../assets/png/solution/p-phone.png";
import imgPUps from "../../../../assets/png/solution/p-ups.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgSmartcity from "../../../../assets/png/solution/smartcity.jpg";
import useSolutionT from "../useSolutionT";

export default function FireAlarm() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c002"), href: "/solution#dir-2" },
          { label: T("fireAlarm.s001") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--fire">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgSmartcity.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("fireAlarm.s001")}</h1>
              <p className="phero__sub">{T("fireAlarm.s002")}</p>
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
              <nav className="rel" aria-label={T("common.c088")}>
                <Link href="/solution/sistemy-bezopasnosti/skud">
                  {T("common.c015")}
                </Link>{" "}
                <Link href="/solution/sistemy-bezopasnosti/videonablyudenie">
                  {T("common.c013")}
                </Link>{" "}
                <Link href="/solution/sistemy-bezopasnosti/okhrannaya-signalizatsiya">
                  {T("common.c014")}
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
                <img src={imgFFlame.src} alt="" />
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
        {/* ===== Пожарная сигнализация ===== */}
        <section className="feat feat--sticky feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              <div
                className="fmap fmap--fire"
                data-links="det>pka,mcp>pka,pka<>ups,pka>disp,pka>sou,pka>aupt,pka>eng"
              >
                <svg className="fmap__wires" aria-hidden="true" />{" "}
                <button
                  className="fmap__orig"
                  type="button"
                  data-zoom={imgFire1.src}
                  data-cap={T("fireAlarm.s003")}
                  aria-label={T("common.c043")}
                />
                <div
                  className="fnode"
                  data-id="det"
                  style={{ gridArea: "det", "--st": "0" }}
                >
                  <img src={imgFSmoke.src} alt="" />
                  <span>{T("common.c089")}</span>
                </div>
                <div
                  className="fnode"
                  data-id="mcp"
                  style={{ gridArea: "mcp", "--st": "0" }}
                >
                  <img src={imgFMcp.src} alt="" />
                  <span>{T("fireAlarm.s004")}</span>
                </div>
                <div
                  className="fnode fnode--core"
                  data-id="pka"
                  style={{ gridArea: "pka", "--st": "1" }}
                >
                  <img src={imgFPanel2.src} alt="" />
                  <span>{T("fireAlarm.s005")}</span>
                </div>
                <div
                  className="fnode"
                  data-id="sou"
                  style={{ gridArea: "sou", "--st": "2" }}
                >
                  <img src={imgFSounder2.src} alt="" />
                  <span>{T("common.c050")}</span>
                </div>
                <div
                  className="fnode"
                  data-id="aupt"
                  style={{ gridArea: "aupt", "--st": "2" }}
                >
                  <img src={imgFGasctl.src} alt="" />
                  <span>{T("fireAlarm.s006")}</span>
                </div>
                <div
                  className="fnode"
                  data-id="ups"
                  style={{ gridArea: "ups", "--st": "2" }}
                >
                  <img src={imgPUps.src} alt="" />
                  <span>{T("common.c016")}</span>
                </div>
                <div
                  className="fnode"
                  data-id="disp"
                  style={{ gridArea: "disp", "--st": "2" }}
                >
                  <img src={imgPPhone.src} alt="" />
                  <span>{T("fireAlarm.s007")}</span>
                </div>
                <div
                  className="fnode"
                  data-id="eng"
                  style={{ gridArea: "eng", "--st": "2" }}
                >
                  <img src={imgAlarmw.src} alt="" />
                  <span>{T("fireAlarm.s008")}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="rv">{T("fireAlarm.s009")}</h3>
              <p className="feat__lead rv">{T("fireAlarm.s010")}</p>
              <ul className="checks">
                <li className="rv">
                  <b>{T("fireAlarm.s011")}</b> {T("fireAlarm.s012")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s013")}</b> {T("fireAlarm.s014")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s015")}</b> {T("fireAlarm.s016")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s017")}</b> {T("fireAlarm.s018")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s019")}</b> {T("fireAlarm.s020")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s021")}</b> {T("fireAlarm.s022")}
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Компоненты пожарной сигнализации ===== */}
        <section className="cond comp">
          <div className="wrap">
            <h3 className="rv">{T("common.c090")}</h3>
            <div className="comp__grid">
              <article className="comp__card rv">
                <em>01</em>
                <div className="comp__stage">
                  <img src={imgFSmoke.src} alt="" loading="lazy" />
                  <img src={imgFMulti.src} alt="" loading="lazy" />
                  <img src={imgFFlame.src} alt="" loading="lazy" />
                </div>
                <h4>{T("fireAlarm.s023")}</h4>
                <ul>
                  <li>{T("fireAlarm.s024")}</li>
                  <li>{T("fireAlarm.s025")}</li>
                  <li>{T("fireAlarm.s026")}</li>
                  <li>{T("fireAlarm.s027")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>02</em>
                <div className="comp__stage">
                  <img src={imgFMcp.src} alt="" loading="lazy" />
                </div>
                <h4>{T("fireAlarm.s028")}</h4>
                <ul>
                  <li>{T("fireAlarm.s029")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>03</em>
                <div className="comp__stage">
                  <img src={imgFPanel2.src} alt="" loading="lazy" />
                </div>
                <h4>{T("fireAlarm.s030")}</h4>
                <ul>
                  <li>{T("fireAlarm.s031")}</li>
                  <li>{T("fireAlarm.s032")}</li>
                  <li>{T("fireAlarm.s033")}</li>
                  <li>{T("fireAlarm.s034")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>04</em>
                <div className="comp__stage">
                  <img src={imgPUps.src} alt="" loading="lazy" />
                </div>
                <h4>{T("common.c091")}</h4>
                <ul>
                  <li>{T("fireAlarm.s035")}</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ===== АУПТ ===== */}
        <section className="feat feat--sticky feat--last feat--flip">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--r">
              {/* fm:fire2.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g"
                  data-links="aps>pkp;pkp>otv;pkp<>snd;otv>pump;pump>pipe;pipe>oro"
                  style={{
                    gridTemplateColumns: "repeat(4,1fr)",
                    gridTemplateAreas: "'aps pkp otv oro' 'aps snd pump pipe'",
                    "--minw": "560px",
                    "--gy": "44px",
                    "--gx": "34px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgFire2.src}
                    data-cap={T("fireAlarm.s036")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode"
                    data-id="aps"
                    style={{ gridArea: "aps", "--st": "0" }}
                  >
                    <img src={imgFSmoke.src} alt="" loading="lazy" />
                    <span>{T("fireAlarm.s037")}</span>
                    <small>{T("common.c089")}</small>
                  </div>
                  <div
                    className="fnode"
                    data-id="pkp"
                    style={{ gridArea: "pkp", "--st": "1" }}
                  >
                    <img src={imgFPanel2.src} alt="" loading="lazy" />
                    <span>{T("fireAlarm.s038")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="otv"
                    style={{ gridArea: "otv", "--st": "2" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <ellipse cx="12" cy="6" rx="6" ry="2.5" />
                      <path d="M6 6v12c0 1.4 2.7 2.5 6 2.5s6-1.1 6-2.5V6M12 3.5V1.5M9.5 1.5h5" />
                    </svg>
                    <span>{T("fireAlarm.s039")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="oro"
                    style={{ gridArea: "oro", "--st": "5" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M12 2.5v6M8 8.5h8l-2 3h-4z" />
                      <path d="M6 15l-2 5M10 15l-1 5M14 15l1 5M18 15l2 5" />
                    </svg>
                    <span>{T("fireAlarm.s040")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="snd"
                    style={{ gridArea: "snd", "--st": "2" }}
                  >
                    <img src={imgFSounder2.src} alt="" loading="lazy" />
                    <span>{T("common.c092")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="pump"
                    style={{ gridArea: "pump", "--st": "3" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <circle cx="10" cy="13" r="5" />
                      <circle cx="10" cy="13" r="1.5" />
                      <path d="M15 13h6M10 8V4h6M3 20.5h14" />
                    </svg>
                    <span>{T("fireAlarm.s041")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="pipe"
                    style={{ gridArea: "pipe", "--st": "4" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M2 14h20M2 18.5h20M8 14v4.5M16 14v4.5M12 14V8M8.5 8h7" />
                    </svg>
                    <span>{T("fireAlarm.s042")}</span>
                  </div>
                </div>
              </div>
              {/* /fm:fire2.jpg */}
            </div>
            <div>
              <h3 className="rv">{T("fireAlarm.s043")}</h3>
              <p className="feat__lead rv">{T("fireAlarm.s044")}</p>
              <ul className="checks">
                <li className="rv">
                  <b>{T("fireAlarm.s045")}</b> {T("fireAlarm.s046")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s047")}</b> {T("fireAlarm.s048")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s049")}</b> {T("fireAlarm.s050")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s051")}</b> {T("fireAlarm.s052")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s053")}</b> {T("fireAlarm.s054")}
                </li>
                <li className="rv">
                  <b>{T("fireAlarm.s055")}</b> {T("fireAlarm.s056")}
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Компоненты АУПТ ===== */}
        <section className="cond comp">
          <div className="wrap">
            <h3 className="rv">{T("common.c090")}</h3>
            <div className="comp__grid">
              <article className="comp__card rv">
                <em>01</em>
                <div className="comp__stage">
                  <img src={imgFFlame.src} alt="" loading="lazy" />
                  <img src={imgFHeat.src} alt="" loading="lazy" />
                </div>
                <h4>{T("fireAlarm.s057")}</h4>
                <ul>
                  <li>{T("fireAlarm.s058")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>02</em>
                <div className="comp__stage">
                  <img src={imgFGasctl.src} alt="" loading="lazy" />
                </div>
                <h4>{T("fireAlarm.s059")}</h4>
                <ul>
                  <li>{T("fireAlarm.s060")}</li>
                  <li>{T("fireAlarm.s061")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>03</em>
                <div className="comp__stage comp__stage--ic">
                  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 3.500h6M10 3.500v3M14 3.500v3" />
                    <rect x="6" y="6.500" width="12" height="14" rx="3.500" />
                    <path d="M6 12h12" />
                  </svg>
                </div>
                <h4>{T("fireAlarm.s062")}</h4>
                <ul>
                  <li>{T("fireAlarm.s063")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>04</em>
                <div className="comp__stage comp__stage--ic">
                  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                    <circle cx="10" cy="13" r="5" />
                    <circle cx="10" cy="13" r="1.500" />
                    <path d="M15 13h6M10 8V4.500h5M3 20.500h14" />
                  </svg>
                </div>
                <h4>{T("fireAlarm.s064")}</h4>
                <ul>
                  <li>{T("fireAlarm.s065")}</li>
                  <li>{T("fireAlarm.s066")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>05</em>
                <div className="comp__stage comp__stage--ic">
                  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M2 13h6.500M15.500 13H22M3.500 10.500v5M20.500 10.500v5" />
                    <circle cx="12" cy="13" r="3.500" />
                    <path d="M12 9.500V5.500M9 5.500h6" />
                  </svg>
                </div>
                <h4>{T("fireAlarm.s067")}</h4>
                <ul>
                  <li>{T("fireAlarm.s068")}</li>
                  <li>{T("fireAlarm.s069")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>06</em>
                <div className="comp__stage comp__stage--ic">
                  <svg className="ic" viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M5 4h14M12 4v5.500M9 9.500h6l-1 3.500h-4zM7 16.500l-1.500 3M12 16v4M17 16.500l1.500 3" />
                  </svg>
                </div>
                <h4>{T("fireAlarm.s070")}</h4>
                <ul>
                  <li>{T("fireAlarm.s071")}</li>
                  <li>{T("fireAlarm.s072")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>07</em>
                <div className="comp__stage">
                  <img src={imgFSounder2.src} alt="" loading="lazy" />
                  <img src={imgFGasalarm.src} alt="" loading="lazy" />
                </div>
                <h4>{T("common.c093")}</h4>
                <ul>
                  <li>{T("fireAlarm.s073")}</li>
                </ul>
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
