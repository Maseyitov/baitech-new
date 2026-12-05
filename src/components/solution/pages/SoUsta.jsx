"use client";
// /solution/sistemy-bezopasnosti/so-pri-usta  ←  ZIP: 10. Система оповещения при угрозе совершения или совершении террористического акта (СО при УСТА)
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgAr25 from "../../../../assets/png/solution/ar25.png";
import imgControllers from "../../../../assets/png/solution/controllers.png";
import imgD1 from "../../../../assets/png/solution/d-1.jpg";
import imgFSounder2 from "../../../../assets/png/solution/f-sounder2.png";
import imgGostS from "../../../../assets/png/solution/gost-s.png";
import imgMonitors from "../../../../assets/png/solution/monitors.png";
import imgPAudio from "../../../../assets/png/solution/p-audio.png";
import imgPIpcam from "../../../../assets/png/solution/p-ipcam.png";
import imgPad from "../../../../assets/png/solution/pad.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgSwitches from "../../../../assets/png/solution/switches.png";
import imgUstaLab from "../../../../assets/png/solution/usta-lab.jpg";
import imgUstaScheme from "../../../../assets/png/solution/usta-scheme.jpg";
import useSolutionT from "../useSolutionT";

export default function SoUsta() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c002"), href: "/solution#dir-2" },
          { label: T("soUsta.s001") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--usta">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgD1.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("soUsta.s002")}</h1>
              <p className="phero__sub">{T("soUsta.s003")}</p>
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
                <Link href="/solution/sistemy-bezopasnosti/opoveshchenie-evakuatsiya">
                  {T("soUsta.s004")}
                </Link>{" "}
                <Link href="/solution/sistemy-bezopasnosti/skud">
                  {T("common.c095")}
                </Link>{" "}
                <Link href="/solution/sistemy-bezopasnosti/videonablyudenie">
                  {T("common.c004")}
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
                <img src={imgAr25.src} alt="" />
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
        {/* ===== Вступление и методика ===== */}
        <section className="intro">
          <div className="wrap intro__grid">
            <div className="rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("soUsta.s005")}
              </p>
              <h2 style={{ marginTop: "16px" }}>{T("soUsta.s006")}</h2>
              <p className="intro__lead">{T("soUsta.s007")}</p>
            </div>
            <div>
              <p className="method rv">{T("soUsta.s008")}</p>
              <ul className="checks checks--tight">
                <li className="rv">{T("soUsta.s009")}</li>
                <li className="rv">{T("soUsta.s010")}</li>
                <li className="rv">{T("soUsta.s011")}</li>
                <li className="rv">{T("soUsta.s012")}</li>
                <li className="rv">{T("soUsta.s013")}</li>
              </ul>
            </div>
          </div>
        </section>
        {/* ===== Сценарии ===== */}
        <section className="cond">
          <div className="wrap">
            <h3 className="rv">{T("soUsta.s014")}</h3>
            <p className="cond__lead rv">{T("soUsta.s015")}</p>
            <div className="cond__grid">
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
                    <img src={imgAr25.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <p>{T("soUsta.s016")}</p>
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
                    <img src={imgPAudio.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <p>{T("soUsta.s017")}</p>
              </div>
              <div className="cond__card cond--zones rv">
                <div className="cond__fx" aria-hidden="true">
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="50" y1="50" x2="16" y2="26" />
                    <line x1="50" y1="50" x2="84" y2="26" />
                    <line x1="50" y1="50" x2="16" y2="80" />
                    <line x1="50" y1="50" x2="84" y2="80" />
                  </svg>
                  <b style={{ left: "16%", top: "26%", "--dl": "0.0s" }}>
                    {T("soUsta.s018")}
                  </b>
                  <b style={{ left: "84%", top: "26%", "--dl": "-0.6s" }}>
                    {T("soUsta.s019")}
                  </b>
                  <b style={{ left: "16%", top: "80%", "--dl": "-1.2s" }}>
                    {T("soUsta.s020")}
                  </b>
                  <b style={{ left: "84%", top: "80%", "--dl": "-1.8s" }}>
                    {T("soUsta.s021")}
                  </b>
                  <span className="ph">
                    <img src={imgFSounder2.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <p>{T("soUsta.s022")}</p>
              </div>
              <div className="cond__card cond--alert rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgPad.src} alt="" />
                  </span>
                </div>
                <em>04</em>
                <p>{T("soUsta.s023")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Преимущества ===== */}
        <section className="biz">
          <div className="wrap">
            <div className="biz__grid biz__grid--2">
              <article className="gcard rv">
                <em>01</em>
                <h3>{T("soUsta.s024")}</h3>
                <p>{T("soUsta.s025")}</p>
              </article>
              <article className="gcard rv">
                <em>02</em>
                <h3>{T("soUsta.s026")}</h3>
                <p>{T("soUsta.s027")}</p>
              </article>
              <article className="gcard rv">
                <em>03</em>
                <h3>{T("soUsta.s028")}</h3>
                <p>{T("soUsta.s029")}</p>
              </article>
              <article className="gcard rv">
                <em>04</em>
                <h3>{T("soUsta.s030")}</h3>
                <p>{T("soUsta.s031")}</p>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Интегратор ===== */}
        <section className="integ">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("common.c027")}
              </p>
              <h2>{T("soUsta.s032")}</h2>
            </header>
            <ol className="tri">
              <li className="rv">
                <b>01</b>
                <p>{T("soUsta.s033")}</p>
              </li>
              <li className="rv">
                <b>02</b>
                <p>{T("soUsta.s034")}</p>
              </li>
              <li className="rv">
                <b>03</b>
                <p>{T("soUsta.s035")}</p>
              </li>
            </ol>
          </div>
        </section>
        {/* ===== Лаборатория ===== */}
        <section className="feat feat--last">
          <div className="wrap feat__grid feat__grid--lab">
            <div className="feat__pic rv rv--l">
              <div className="photo photo--tall">
                <img
                  src={imgUstaLab.src}
                  alt={T("soUsta.s036")}
                  loading="lazy"
                  data-par=""
                />
                <div className="scan" aria-hidden="true" />
                <div className="hud hud--armed" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 3l7 3v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z" />
                    <path d="M9 12l2.200 2.200L15.500 10" />
                  </svg>
                  <span>{T("soUsta.s037")}</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="rv">{T("soUsta.s038")}</h3>
              <p className="feat__lead rv">{T("soUsta.s039")}</p>
            </div>
          </div>
        </section>
        {/* ===== Компоненты ===== */}
        <section className="arch arch--flat">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("soUsta.s040")}
              </p>
              <h2>{T("common.c090")}</h2>
            </header>
            <div className="arch__pic rv">
              {/* fm:usta-scheme.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g fmap--wide"
                  data-links="usta-f3;usta-f2;usta-f1;f3-soue;f2-soue;f1-soue;f1-sw;arm-sw;sw-pult;pult-soue"
                  style={{
                    gridTemplateColumns: "1fr 1.6fr 1fr",
                    gridTemplateAreas:
                      "'usta f3 soue' 'usta f2 soue' 'usta f1 soue' 'arm sw pult'",
                    "--minw": "600px",
                    "--gy": "26px",
                    "--gx": "60px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgUstaScheme.src}
                    data-cap={T("soUsta.s041")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode fnode--core"
                    data-id="usta"
                    style={{ gridArea: "usta", "--st": "0" }}
                  >
                    <img src={imgControllers.src} alt="" loading="lazy" />
                    <span>{T("soUsta.s001")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="f3"
                    style={{ gridArea: "f3", "--st": "1" }}
                  >
                    <div className="fnode__pics">
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                    </div>
                    <span>{T("soUsta.s042")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="f2"
                    style={{ gridArea: "f2", "--st": "1" }}
                  >
                    <div className="fnode__pics">
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                    </div>
                    <span>{T("soUsta.s043")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="f1"
                    style={{ gridArea: "f1", "--st": "1" }}
                  >
                    <div className="fnode__pics">
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                      <img src={imgPIpcam.src} alt="" loading="lazy" />
                    </div>
                    <span>{T("soUsta.s044")}</span>
                  </div>
                  <div
                    className="fnode fnode--core"
                    data-id="soue"
                    style={{ gridArea: "soue", "--st": "2" }}
                  >
                    <img src={imgFSounder2.src} alt="" loading="lazy" />
                    <span>{T("common.c050")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="arm"
                    style={{ gridArea: "arm", "--st": "3" }}
                  >
                    <img src={imgMonitors.src} alt="" loading="lazy" />
                    <span>{T("soUsta.s045")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="sw"
                    style={{ gridArea: "sw", "--st": "3" }}
                  >
                    <img src={imgSwitches.src} alt="" loading="lazy" />
                  </div>
                  <div
                    className="fnode"
                    data-id="pult"
                    style={{ gridArea: "pult", "--st": "3" }}
                  >
                    <img src={imgPad.src} alt="" loading="lazy" />
                    <span>{T("soUsta.s046")}</span>
                  </div>
                </div>
              </div>
              {/* /fm:usta-scheme.jpg */}
            </div>
          </div>
        </section>
        {/* ===== Требования ===== */}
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
                <h4 className="reg__h">{T("soUsta.s047")}</h4>
              </div>
              <div className="reg__grid">
                <article className="doc rv">
                  <div className="doc__top">
                    <img src={imgGostS.src} alt="" loading="lazy" />
                    <span>{T("soUsta.s048")}</span>
                  </div>
                  <p>
                    <b>{T("soUsta.s049")}</b> {T("soUsta.s050")}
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
                    <span>{T("soUsta.s051")}</span>
                  </div>
                  <p>
                    <b>{T("soUsta.s052")}</b> {T("soUsta.s053")}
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
                    <span>{T("common.c053")}</span>
                  </div>
                  <p>
                    <b>{T("soUsta.s054")}</b> {T("soUsta.s055")}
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
