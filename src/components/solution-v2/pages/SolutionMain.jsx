"use client";
// /solution  ←  ZIP: 01. От проектирования до пусконаладки. Под ключ
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";

// картинки — assets/png/solution
// логотипы партнёров — положите файлы в assets/png/solution/brands/
import imgBrandHikvision from "../../../../assets/png/solution/brands/hikvision.png";
import imgBrandDahua from "../../../../assets/png/solution/brands/dahua.png";
import imgBrandZkteco from "../../../../assets/png/solution/brands/zkteco.png";
import imgAlarm from "../../../../assets/png/solution/alarm.png";
import imgAr25 from "../../../../assets/png/solution/ar25.png";
import imgBridge from "../../../../assets/png/solution/bridge.png";
import imgCable from "../../../../assets/png/solution/cable.png";
import imgClock from "../../../../assets/png/solution/clock.svg";
import imgCtrl1 from "../../../../assets/png/solution/ctrl1.jpg";
import imgCyber from "../../../../assets/png/solution/cyber.png";
import imgD1 from "../../../../assets/png/solution/d-1.jpg";
import imgD2 from "../../../../assets/png/solution/d-2.jpg";
import imgD3 from "../../../../assets/png/solution/d-3.jpg";
import imgDTraffic from "../../../../assets/png/solution/d-traffic.jpg";
import imgDTransport from "../../../../assets/png/solution/d-transport.jpg";
import imgDwex from "../../../../assets/png/solution/dwex.png";
import imgEnergy from "../../../../assets/png/solution/energy.jpg";
import imgFSounder2 from "../../../../assets/png/solution/f-sounder2.png";
import imgLight from "../../../../assets/png/solution/light.svg";
import imgPAudio from "../../../../assets/png/solution/p-audio.png";
import imgPIpcam from "../../../../assets/png/solution/p-ipcam.png";
import imgPNvr from "../../../../assets/png/solution/p-nvr.jpg";
import imgPPhone from "../../../../assets/png/solution/p-phone.png";
import imgPPsu from "../../../../assets/png/solution/p-psu.png";
import imgPPtz from "../../../../assets/png/solution/p-ptz.png";
import imgPReader from "../../../../assets/png/solution/p-reader.png";
import imgPUps from "../../../../assets/png/solution/p-ups.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgPower from "../../../../assets/png/solution/power.jpg";
import imgPower2 from "../../../../assets/png/solution/power2.jpg";
import imgSafecity from "../../../../assets/png/solution/safecity.jpg";
import imgSmartcity from "../../../../assets/png/solution/smartcity.jpg";
import imgSoft from "../../../../assets/png/solution/soft.png";
import imgStorage from "../../../../assets/png/solution/storage.png";
import imgSub2 from "../../../../assets/png/solution/sub2.jpg";
import imgSwitches from "../../../../assets/png/solution/switches.png";
import imgTower from "../../../../assets/png/solution/tower.png";
import imgTurnstile from "../../../../assets/png/solution/turnstile.png";
import useSolutionT from "../useSolutionT";

export default function SolutionMain() {
  const T = useSolutionT();

  return (
    <SolutionShell>
      {/* ===== Первый экран ===== */}
      <section className="hero" id="hero">
        <div className="hero__slides" aria-hidden="true">
          <div
            className="hero__slide is-on"
            style={{ backgroundImage: `url(${imgDTransport.src})` }}
          />
          <div
            className="hero__slide"
            style={{ backgroundImage: `url(${imgSmartcity.src})` }}
          />
          <div
            className="hero__slide"
            style={{
              backgroundImage: `url(${imgPower.src})`,
              backgroundPosition: "85% 50%",
            }}
          />
          <div
            className="hero__slide"
            style={{ backgroundImage: `url(${imgD1.src})` }}
          />
        </div>
        <div className="hero__shade" aria-hidden="true" />
        <div className="hero__grid" aria-hidden="true" />
        <div className="wrap hero__in">
          <p className="eyebrow eyebrow--light">
            <span className="dot" />
            {T("solutionMain.s002")}
          </p>
          <h1 className="hero__title">
            <span className="line">
              <span>{T("solutionMain.s003")}</span>
            </span>{" "}
            <span className="line">
              <span>{T("solutionMain.s004")}</span>
            </span>{" "}
            <span className="line">
              <span>
                <em>{T("solutionMain.s005")}</em>
              </span>
            </span>
          </h1>
          <p className="hero__lead">{T("solutionMain.s006")}</p>
          <div className="hero__cta">
            <a
              className="btn btn--green"
              href="https://wa.me/996558000222"
              target="_blank"
              rel="noopener"
            >
              {T("solutionMain.s007")}{" "}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>{" "}
            <a className="btn btn--ghost" href="/baitech-presentation.pdf">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
              </svg>
              {T("solutionMain.s008")}
            </a>
          </div>
        </div>
        <div
          className="wrap hero__tabs"
          role="tablist"
          aria-label={T("solutionMain.s009")}
        >
          <button className="htab is-on" role="tab" data-go="#dir-1">
            <b>01</b>
            <span>{T("solutionMain.s010")}</span>
            <i />
          </button>{" "}
          <button className="htab" role="tab" data-go="#dir-2">
            <b>02</b>
            <span>{T("common.c002")}</span>
            <i />
          </button>{" "}
          <button className="htab" role="tab" data-go="#dir-3">
            <b>03</b>
            <span>{T("solutionMain.s011")}</span>
            <i />
          </button>{" "}
          <button className="htab" role="tab" data-go="#dir-4">
            <b>04</b>
            <span>{T("common.c003")}</span>
            <i />
          </button>
        </div>
      </section>
      {/* ===== Цифры ===== */}
      <section className="facts">
        <div className="wrap facts__in">
          <div className="fact rv">
            <b data-count="4">4</b>
            <span>{T("solutionMain.s012")}</span>
          </div>
          <div className="fact rv">
            <b data-count="17">17</b>
            <span>{T("solutionMain.s013")}</span>
          </div>
          <div className="fact rv">
            <b data-count="5">5</b>
            <span>{T("solutionMain.s014")}</span>
          </div>
          <div className="fact fact--txt rv">
            <b>1</b>
            <span>{T("solutionMain.s015")}</span>
          </div>
        </div>
      </section>
      {/* ===== Бегущая строка ===== */}
      <div className="ticker" aria-hidden="true">
        <div className="ticker__row">
          <span>{T("common.c004")}</span>
          <span>{T("solutionMain.s016")}</span>
          <span>{T("solutionMain.s017")}</span>
          <span>{T("common.c005")}</span>
          <span>{T("solutionMain.s018")}</span>
          <span>{T("solutionMain.s019")}</span>
          <span>{T("common.c006")}</span>
          <span>{T("solutionMain.s020")}</span>
          <span>{T("solutionMain.s021")}</span> <span>{T("common.c004")}</span>
          <span>{T("solutionMain.s016")}</span>
          <span>{T("solutionMain.s017")}</span>
          <span>{T("common.c005")}</span>
          <span>{T("solutionMain.s018")}</span>
          <span>{T("solutionMain.s019")}</span>
          <span>{T("common.c006")}</span>
          <span>{T("solutionMain.s020")}</span>
          <span>{T("solutionMain.s021")}</span>
        </div>
      </div>
      {/* ===== Направления ===== */}
      <section className="dirs" id="dirs">
        <div className="wrap">
          <header className="shead rv">
            <p className="eyebrow">
              <span className="dot" />
              {T("solutionMain.s009")}
            </p>
            <h2>
              {T("solutionMain.s022")}
              <br />
              {T("solutionMain.s023")}
            </h2>
          </header>
          {/* 01 */}
          <article className="dir" id="dir-1">
            <div className="dir__visual rv rv--l">
              <div className="photo">
                <img
                  src={imgDTransport.src}
                  alt={T("solutionMain.s024")}
                  loading="lazy"
                  data-par=""
                />
                <div className="hud hud--wave">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <span>{T("solutionMain.s025")}</span>
                </div>
              </div>
              <figure className="chip chip--a">
                <img src={imgPPhone.src} alt="" loading="lazy" />
                <figcaption>{T("solutionMain.s026")}</figcaption>
              </figure>
              <figure className="chip chip--b">
                <img src={imgPAudio.src} alt="" loading="lazy" />
                <figcaption>{T("solutionMain.s027")}</figcaption>
              </figure>
            </div>
            <div className="dir__body">
              <span className="dir__num rv">01</span>
              <h3 className="rv">{T("solutionMain.s010")}</h3>
              <p className="dir__lead rv">{T("solutionMain.s028")}</p>
              <ul className="subs">
                <li className="rv">
                  <Link href="/solution/promyshlennaya-svyaz/promyshlennaya-svyaz">
                    <img className="ph" src={imgDwex.src} alt="" />
                    <span>{T("common.c005")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/promyshlennaya-svyaz/opoveshchenie">
                    <img className="ph" src={imgAr25.src} alt="" />
                    <span>{T("common.c007")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/promyshlennaya-svyaz/telefonnaya-svyaz">
                    <img className="ph" src={imgPPhone.src} alt="" />
                    <span>{T("common.c008")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/promyshlennaya-svyaz/besprovodnye-sistemy">
                    <img className="ph" src={imgCyber.src} alt="" />
                    <span>{T("common.c009")}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </article>
          {/* 02 */}
          <article className="dir dir--flip" id="dir-2">
            <div className="dir__visual rv rv--r">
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
              <figure className="chip chip--a">
                <img src={imgPPtz.src} alt="" loading="lazy" />
                <figcaption>{T("solutionMain.s030")}</figcaption>
              </figure>
              <figure className="chip chip--b">
                <img src={imgPIpcam.src} alt="" loading="lazy" />
                <figcaption>{T("solutionMain.s031")}</figcaption>
              </figure>
              <figure className="chip chip--c">
                <img src={imgPReader.src} alt="" loading="lazy" />
                <figcaption>{T("solutionMain.s032")}</figcaption>
              </figure>
            </div>
            <div className="dir__body">
              <span className="dir__num rv">02</span>
              <h3 className="rv">{T("common.c002")}</h3>
              <p className="dir__lead rv">{T("solutionMain.s033")}</p>
              <ul className="subs">
                <li className="rv">
                  <Link href="/solution/sistemy-bezopasnosti/opoveshchenie-evakuatsiya">
                    <img className="ph" src={imgFSounder2.src} alt="" />
                    <span>{T("common.c012")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/sistemy-bezopasnosti/videonablyudenie">
                    <img className="ph" src={imgPIpcam.src} alt="" />
                    <span>{T("common.c013")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/sistemy-bezopasnosti/okhrannaya-signalizatsiya">
                    <img className="ph" src={imgAlarm.src} alt="" />
                    <span>{T("common.c014")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/sistemy-bezopasnosti/skud">
                    <img className="ph" src={imgTurnstile.src} alt="" />
                    <span>{T("common.c015")}</span>
                  </Link>
                </li>
                <li className="rv subs__wide">
                  <Link href="/solution/sistemy-bezopasnosti/so-pri-usta">
                    <img className="ph" src={imgTower.src} alt="" />
                    <span>{T("solutionMain.s034")}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </article>
          {/* 03 */}
          <article className="dir" id="dir-3">
            <div className="dir__visual rv rv--l">
              <div className="photo">
                <img
                  src={imgSub2.src}
                  alt={T("solutionMain.s035")}
                  loading="lazy"
                  data-par=""
                />
                <div className="hud hud--pulse">
                  <svg viewBox="0 0 120 28" aria-hidden="true">
                    <path d="M0 14h22l5-9 7 18 6-13 4 4h18l5-9 7 18 6-13 4 4h36" />
                  </svg>
                  <span>{T("solutionMain.s036")}</span>
                </div>
              </div>
              <figure className="chip chip--a">
                <img src={imgPUps.src} alt="" loading="lazy" />
                <figcaption>{T("common.c016")}</figcaption>
              </figure>
              <figure className="chip chip--b">
                <img src={imgPPsu.src} alt="" loading="lazy" />
                <figcaption>{T("solutionMain.s037")}</figcaption>
              </figure>
            </div>
            <div className="dir__body">
              <span className="dir__num rv">03</span>
              <h3 className="rv">{T("common.c017")}</h3>
              <p className="dir__lead rv">{T("solutionMain.s038")}</p>
              <ul className="subs">
                <li className="rv">
                  <Link href="/solution/elektrooborudovanie/kabelnesushchie-sistemy">
                    <img src={imgCable.src} alt="" />
                    <span>{T("common.c018")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/elektrooborudovanie/sistemy-elektropitaniya">
                    <img className="ph" src={imgPUps.src} alt="" />
                    <span>{T("common.c019")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/elektrooborudovanie/promyshlennoe-osveshchenie">
                    <img src={imgLight.src} alt="" />
                    <span>{T("common.c020")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/elektrooborudovanie/monitoring-i-kontrol">
                    <img className="ph" src={imgSoft.src} alt="" />
                    <span>{T("common.c021")}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </article>
          {/* 04 */}
          <article className="dir dir--flip" id="dir-4">
            <div className="dir__visual rv rv--r">
              <div className="photo">
                <img
                  src={imgD1.src}
                  alt={T("solutionMain.s039")}
                  loading="lazy"
                  data-par=""
                />
                <div className="pings" aria-hidden="true">
                  <i style={{ left: "22%", top: "62%" }} />
                  <i style={{ left: "48%", top: "74%" }} />
                  <i style={{ left: "71%", top: "58%" }} />
                  <i style={{ left: "86%", top: "30%" }} />
                </div>
              </div>
              <figure className="chip chip--a chip--dark">
                <img src={imgPNvr.src} alt="" loading="lazy" />
                <figcaption>{T("solutionMain.s040")}</figcaption>
              </figure>
            </div>
            <div className="dir__body">
              <span className="dir__num rv">04</span>
              <h3 className="rv">{T("common.c003")}</h3>
              <p className="dir__lead rv">{T("solutionMain.s041")}</p>
              <ul className="subs">
                <li className="rv">
                  <Link href="/solution/infrastruktura/seti-peredachi-dannyh">
                    <img className="ph" src={imgSwitches.src} alt="" />
                    <span>{T("common.c022")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/infrastruktura/bshpd-i-rrl">
                    <img className="ph" src={imgBridge.src} alt="" />
                    <span>{T("common.c023")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/infrastruktura/sistemy-obrabotki-i-hraneniya-dannyh">
                    <img className="ph" src={imgStorage.src} alt="" />
                    <span>{T("common.c024")}</span>
                  </Link>
                </li>
                <li className="rv">
                  <Link href="/solution/infrastruktura/sistemy-chasofikatsii">
                    <img src={imgClock.src} alt="" />
                    <span>{T("common.c025")}</span>
                  </Link>
                </li>
              </ul>
            </div>
          </article>
        </div>
      </section>
      {/* ===== Схема ===== */}
      <section className="scheme" id="scheme">
        <div className="wrap">
          <header className="shead shead--light rv">
            <p className="eyebrow eyebrow--light">
              <span className="dot" />
              {T("solutionMain.s042")}
            </p>
            <h2>
              {T("solutionMain.s043")}
              <br />
              {T("solutionMain.s044")}
            </h2>
            <p>{T("solutionMain.s045")}</p>
          </header>
          <div className="map" id="map">
            <svg className="map__wires" aria-hidden="true" />
            <div className="map__col">
              <p className="map__cap">{T("solutionMain.s046")}</p>
              <div className="node rv" data-id="cam">
                <img src={imgPIpcam.src} alt="" />
                <span>{T("solutionMain.s047")}</span>
              </div>
              <div className="node rv" data-id="acs">
                <img src={imgPReader.src} alt="" />
                <span>{T("solutionMain.s048")}</span>
              </div>
              <div className="node rv" data-id="talk">
                <img src={imgPPhone.src} alt="" />
                <span>{T("solutionMain.s026")}</span>
              </div>
              <div className="node rv" data-id="spk">
                <img src={imgPAudio.src} alt="" />
                <span>{T("common.c007")}</span>
              </div>
            </div>
            <div className="map__col map__col--mid">
              <p className="map__cap">{T("solutionMain.s049")}</p>
              <div className="node node--core rv" data-id="net">
                <img src={imgSwitches.src} alt="" />
                <span>{T("solutionMain.s050")}</span>
              </div>
              <div className="node rv" data-id="ups">
                <img src={imgPUps.src} alt="" />
                <span>{T("solutionMain.s051")}</span>
              </div>
            </div>
            <div className="map__col">
              <p className="map__cap">{T("solutionMain.s052")}</p>
              <div className="node node--screen rv" data-id="center">
                <div className="screen">
                  <video
                    src="/video/radar-s.mp4"
                    muted
                    loop
                    playsInline
                    preload="none"
                    poster={imgCtrl1.src}
                  />
                  <em>
                    <i />
                    LIVE
                  </em>
                </div>
                <span>{T("common.c026")}</span>
              </div>
              <div className="node rv" data-id="srv">
                <img src={imgStorage.src} alt="" />
                <span>{T("solutionMain.s053")}</span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ===== Этапы ===== */}
      <section className="steps" id="steps">
        <div className="wrap">
          <header className="shead rv">
            <p className="eyebrow">
              <span className="dot" />
              {T("common.c027")}
            </p>
            <h2>
              {T("solutionMain.s054")}
              <br />
              {T("solutionMain.s055")}
            </h2>
          </header>
          <ol className="flow" id="flow">
            <li className="rv">
              <b>01</b>
              <h4>{T("solutionMain.s056")}</h4>
              <p>{T("solutionMain.s057")}</p>
            </li>
            <li className="rv">
              <b>02</b>
              <h4>{T("solutionMain.s058")}</h4>
              <p>{T("solutionMain.s059")}</p>
            </li>
            <li className="rv">
              <b>03</b>
              <h4>{T("solutionMain.s060")}</h4>
              <p>{T("solutionMain.s061")}</p>
            </li>
            <li className="rv">
              <b>04</b>
              <h4>{T("solutionMain.s062")}</h4>
              <p>{T("solutionMain.s063")}</p>
            </li>
            <li className="rv">
              <b>05</b>
              <h4>{T("solutionMain.s064")}</h4>
              <p>{T("solutionMain.s065")}</p>
            </li>
          </ol>
        </div>
      </section>
      {/* ===== Где применяем ===== */}
      <section className="where" id="where">
        <div className="wrap">
          <header className="shead rv">
            <p className="eyebrow">
              <span className="dot" />
              {T("solutionMain.s066")}
            </p>
            <h2>{T("solutionMain.s067")}</h2>
          </header>
          <div className="bento">
            <a className="tile tile--xl rv" href="#dir-1">
              <img src={imgPlant.src} alt="" loading="lazy" />
              <div>
                <h4>{T("solutionMain.s068")}</h4>
                <p>{T("solutionMain.s069")}</p>
              </div>
            </a>{" "}
            <a className="tile rv" href="#dir-3">
              <img src={imgPower2.src} alt="" loading="lazy" />
              <div>
                <h4>{T("solutionMain.s070")}</h4>
                <p>{T("solutionMain.s071")}</p>
              </div>
            </a>{" "}
            <a className="tile rv" href="#dir-2">
              <img src={imgDTraffic.src} alt="" loading="lazy" />
              <div>
                <h4>{T("solutionMain.s072")}</h4>
                <p>{T("solutionMain.s073")}</p>
              </div>
            </a>{" "}
            <a className="tile rv" href="#dir-4">
              <img src={imgD3.src} alt="" loading="lazy" />
              <div>
                <h4>{T("solutionMain.s074")}</h4>
                <p>{T("solutionMain.s075")}</p>
              </div>
            </a>{" "}
            <a className="tile rv" href="#dir-2">
              <img src={imgD2.src} alt="" loading="lazy" />
              <div>
                <h4>{T("solutionMain.s076")}</h4>
                <p>{T("solutionMain.s077")}</p>
              </div>
            </a>{" "}
            <a className="tile tile--w rv" href="#dir-2">
              <img src={imgSafecity.src} alt="" loading="lazy" />
              <div>
                <h4>{T("solutionMain.s078")}</h4>
                <p>{T("solutionMain.s079")}</p>
              </div>
            </a>
          </div>
          <div className="partners rv">
            <p className="partners__title">{T("solutionMain.s080")}</p>
            <ul className="partners__list">
              <li>
                <img
                  src={imgBrandHikvision.src}
                  alt="Hikvision"
                  loading="lazy"
                />
              </li>
              <li>
                <img src={imgBrandDahua.src} alt="Dahua" loading="lazy" />
              </li>
              <li>
                <img src={imgBrandZkteco.src} alt="ZKTeco" loading="lazy" />
              </li>
            </ul>
          </div>
        </div>
      </section>
      {/* ===== Призыв ===== */}
      <section className="cta">
        <div className="cta__bg" aria-hidden="true">
          <img src={imgEnergy.src} alt="" loading="lazy" data-par="" />
        </div>
        <div className="wrap cta__in">
          <h2 className="rv">
            {T("solutionMain.s081")}
            <br />
            {T("solutionMain.s082")}
          </h2>
          <p className="rv">{T("solutionMain.s083")}</p>
          <div className="hero__cta rv">
            <a
              className="btn btn--green"
              href="https://wa.me/996558000222"
              target="_blank"
              rel="noopener"
            >
              {T("solutionMain.s084")}{" "}
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>{" "}
            <a className="btn btn--ghost" href="tel:+996558000222">
              +996 558 000 222
            </a>{" "}
            <a className="btn btn--ghost" href="/baitech-presentation.pdf">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 4v11M7 11l5 5 5-5M5 20h14" />
              </svg>
              {T("solutionMain.s085")}
            </a>
          </div>
        </div>
      </section>
    </SolutionShell>
  );
}
