"use client";
// /solution/sistemy-bezopasnosti/videonablyudenie  ←  ZIP: 07. Охранное и технологическое видеонаблюдение
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgCtrl1 from "../../../../assets/png/solution/ctrl1.jpg";
import imgDTraffic from "../../../../assets/png/solution/d-traffic.jpg";
import imgMonitors from "../../../../assets/png/solution/monitors.png";
import imgNvr from "../../../../assets/png/solution/nvr.png";
import imgPIpcam from "../../../../assets/png/solution/p-ipcam.png";
import imgPPsu from "../../../../assets/png/solution/p-psu.png";
import imgPPtz from "../../../../assets/png/solution/p-ptz.png";
import imgPThermal from "../../../../assets/png/solution/p-thermal.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgSoft from "../../../../assets/png/solution/soft.png";
import imgStorage from "../../../../assets/png/solution/storage.png";
import imgSwitches from "../../../../assets/png/solution/switches.png";
import imgVideoScheme from "../../../../assets/png/solution/video-scheme.jpg";
import useSolutionT from "../useSolutionT";

export default function VideoSurveillance() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c002"), href: "/solution#dir-2" },
          { label: T("videoSurveillance.s001") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--video">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgDTraffic.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("videoSurveillance.s001")}</h1>
              <p className="phero__sub">{T("videoSurveillance.s002")}</p>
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
                <Link href="/solution/sistemy-bezopasnosti/okhrannaya-signalizatsiya">
                  {T("common.c014")}
                </Link>{" "}
                <Link href="/solution/sistemy-bezopasnosti/opoveshchenie-evakuatsiya">
                  {T("common.c012")}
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
                <img src={imgPPtz.src} alt="" />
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
        {/* ===== Вступление ===== */}
        <section className="intro intro--solo">
          <div className="wrap">
            <div className="rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("common.c011")}
              </p>
              <h2 style={{ marginTop: "16px" }}>
                {T("videoSurveillance.s003")}
              </h2>
              <p className="intro__lead">{T("videoSurveillance.s004")}</p>
            </div>
          </div>
        </section>
        {/* ===== Преимущества ===== */}
        <section className="cond">
          <div className="wrap">
            <div className="cond__grid cond__grid--3">
              <div className="cond__card cond--ai rv">
                <div className="cond__fx" aria-hidden="true">
                  <div className="detect">
                    <b />
                    <mark>{T("videoSurveillance.s005")}</mark>
                  </div>
                  <div className="scan" />
                  <span className="ph">
                    <img src={imgPIpcam.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <p>{T("videoSurveillance.s006")}</p>
              </div>
              <div className="cond__card cond--zones rv">
                <div className="cond__fx" aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="50" y1="50" x2="15" y2="26" />
                    <line x1="50" y1="50" x2="84" y2="26" />
                    <line x1="50" y1="50" x2="16" y2="80" />
                    <line x1="50" y1="50" x2="83" y2="80" />
                  </svg>
                  <b style={{ left: "15%", top: "26%", "--dl": "0.0s" }}>
                    {T("videoSurveillance.s007")}
                  </b>
                  <b style={{ left: "84%", top: "26%", "--dl": "-0.6s" }}>
                    {T("videoSurveillance.s007")}
                  </b>
                  <b style={{ left: "16%", top: "80%", "--dl": "-1.2s" }}>
                    {T("videoSurveillance.s008")}
                  </b>
                  <b style={{ left: "83%", top: "80%", "--dl": "-1.8s" }}>
                    {T("videoSurveillance.s009")}
                  </b>
                  <span className="ph">
                    <img src={imgNvr.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <p>{T("videoSurveillance.s010")}</p>
              </div>
              <div className="cond__card cond--link rv">
                <div className="cond__fx" aria-hidden="true">
                  <b className="l">{T("common.c084")}</b>
                  <b className="r">IP</b>
                  <u />
                  <i style={{ "--dl": "0.00s" }} />
                  <i style={{ "--dl": "-0.75s" }} />
                  <i style={{ "--dl": "-1.50s" }} />
                  <i style={{ "--dl": "-2.25s" }} />
                  <span className="ph">
                    <img src={imgPThermal.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <p>{T("videoSurveillance.s011")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Видеонаблюдение в составе КСБ ===== */}
        <section className="feat feat--sticky feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              <div className="photo">
                <img
                  src={imgCtrl1.src}
                  alt={T("common.c010")}
                  loading="lazy"
                  data-par=""
                />
                <div className="detect" aria-hidden="true">
                  <b />
                  <span>{T("common.c011")}</span>
                </div>
                <div className="scan" aria-hidden="true" />
              </div>
            </div>
            <div>
              <h3 className="rv">{T("videoSurveillance.s012")}</h3>
              <p className="feat__lead rv">{T("videoSurveillance.s013")}</p>
              <ul className="checks">
                <li className="rv">
                  <b>{T("videoSurveillance.s014")}</b>{" "}
                  {T("videoSurveillance.s015")}
                </li>
                <li className="rv">
                  <b>{T("videoSurveillance.s016")}</b>{" "}
                  {T("videoSurveillance.s017")}
                </li>
                <li className="rv">
                  <b>{T("videoSurveillance.s018")}</b>{" "}
                  {T("videoSurveillance.s019")}
                </li>
                <li className="rv">
                  <b>{T("videoSurveillance.s020")}</b>{" "}
                  {T("videoSurveillance.s021")}
                </li>
                <li className="rv">
                  <b>{T("videoSurveillance.s022")}</b>{" "}
                  {T("videoSurveillance.s023")}
                </li>
                <li className="rv">
                  <b>{T("videoSurveillance.s024")}</b>{" "}
                  {T("videoSurveillance.s025")}
                </li>
                <li className="rv">
                  <b>{T("common.c074")}</b> {T("videoSurveillance.s026")}
                </li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Компоненты ===== */}
        <section className="cond comp">
          <div className="wrap">
            <h3 className="rv">{T("common.c090")}</h3>
            <div className="comp__grid comp__grid--5">
              <article className="comp__card rv">
                <em>01</em>
                <div className="comp__stage">
                  <img src={imgPIpcam.src} alt="" loading="lazy" />
                  <img src={imgPPtz.src} alt="" loading="lazy" />
                  <img src={imgPThermal.src} alt="" loading="lazy" />
                </div>
                <h4>{T("videoSurveillance.s027")}</h4>
                <ul>
                  <li>{T("videoSurveillance.s028")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>02</em>
                <div className="comp__stage">
                  <img src={imgNvr.src} alt="" loading="lazy" />
                  <img src={imgStorage.src} alt="" loading="lazy" />
                </div>
                <h4>{T("videoSurveillance.s029")}</h4>
                <ul>
                  <li>{T("videoSurveillance.s030")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>03</em>
                <div className="comp__stage">
                  <img src={imgMonitors.src} alt="" loading="lazy" />
                </div>
                <h4>{T("videoSurveillance.s031")}</h4>
                <ul>
                  <li>{T("videoSurveillance.s032")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>04</em>
                <div className="comp__stage">
                  <img src={imgSoft.src} alt="" loading="lazy" />
                </div>
                <h4>{T("videoSurveillance.s033")}</h4>
                <ul>
                  <li>{T("videoSurveillance.s034")}</li>
                  <li>{T("videoSurveillance.s035")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>05</em>
                <div className="comp__stage">
                  <img src={imgSwitches.src} alt="" loading="lazy" />
                  <img src={imgPPsu.src} alt="" loading="lazy" />
                </div>
                <h4>{T("videoSurveillance.s036")}</h4>
                <ul>
                  <li>{T("videoSurveillance.s037")}</li>
                  <li>{T("videoSurveillance.s038")}</li>
                  <li>{T("videoSurveillance.s039")}</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Схема ===== */}
        <section className="arch">
          <div className="wrap">
            <div className="arch__pic rv">
              {/* fm:video-scheme.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g fmap--wide"
                  data-links="ksb<>srv;srv<>sw;sw<>cam;sw<>urm"
                  style={{
                    gridTemplateColumns: "1fr 1.2fr 1fr",
                    gridTemplateAreas:
                      "'cam ksb cloud' 'cam srv urm' 'cam sw arm'",
                    "--minw": "560px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgVideoScheme.src}
                    data-cap={T("videoSurveillance.s040")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode fnode--zone"
                    data-id="cam"
                    style={{ gridArea: "cam", "--st": "0" }}
                  >
                    <span>{T("videoSurveillance.s041")}</span>
                    <div className="fnode__pics">
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPPtz.src} alt="" loading="lazy" />
                      <svg
                        className="fic"
                        viewBox="0 0 24 24"
                        aria-hidden="true"
                      >
                        <path d="M12 12c-2-3-3.5-4.5-6-4.5a4.5 4.5 0 0 0 0 9c2.5 0 4-1.5 6-4.5zm0 0c2 3 3.5 4.5 6 4.5a4.5 4.5 0 0 0 0-9c-2.5 0-4 1.5-6 4.5z" />
                      </svg>
                    </div>
                    <small>{T("videoSurveillance.s042")}</small>
                  </div>
                  <div
                    className="fnode"
                    data-id="ksb"
                    style={{ gridArea: "ksb", "--st": "2" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="4" y="3" width="16" height="9" rx="2" />
                      <path d="M4 6.5h16M12 12v3M5 21v-3h14v3M12 15v3" />
                      <rect x="3" y="18.5" width="4" height="3" />
                      <rect x="10" y="18.5" width="4" height="3" />
                      <rect x="17" y="18.5" width="4" height="3" />
                    </svg>
                    <span>{T("videoSurveillance.s043")}</span>
                  </div>
                  <div
                    className="fnode fnode--core"
                    data-id="srv"
                    style={{ gridArea: "srv", "--st": "1" }}
                  >
                    <div className="fnode__pics">
                      <img src={imgNvr.src} alt="" loading="lazy" />
                      <img src={imgStorage.src} alt="" loading="lazy" />
                    </div>
                    <span>{T("videoSurveillance.s044")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="sw"
                    style={{ gridArea: "sw", "--st": "1" }}
                  >
                    <img src={imgSwitches.src} alt="" loading="lazy" />
                    <span>{T("videoSurveillance.s045")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="cloud"
                    style={{ gridArea: "cloud", "--st": "3" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M7 18a4 4 0 0 1-.6-7.9A6 6 0 0 1 18 9.6 4.2 4.2 0 0 1 17.5 18z" />
                    </svg>
                    <span>{T("videoSurveillance.s046")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="urm"
                    style={{ gridArea: "urm", "--st": "2" }}
                  >
                    <img src={imgMonitors.src} alt="" loading="lazy" />
                    <span>{T("videoSurveillance.s047")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="arm"
                    style={{ gridArea: "arm", "--st": "3" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="4" width="11" height="8" rx="1.5" />
                      <path d="M2 15h20M4 15v6M20 15v6M8.5 12v3" />
                      <circle cx="18" cy="8" r="2.5" />
                    </svg>
                    <span>{T("videoSurveillance.s048")}</span>
                  </div>
                </div>
              </div>
              {/* /fm:video-scheme.jpg */}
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
