"use client";
// /solution/sistemy-bezopasnosti/okhrannaya-signalizatsiya  ←  ZIP: 08. Охранная сигнализация
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgADoor from "../../../../assets/png/solution/a-door.png";
import imgAGlass from "../../../../assets/png/solution/a-glass.png";
import imgAKeyfob from "../../../../assets/png/solution/a-keyfob.png";
import imgAPir from "../../../../assets/png/solution/a-pir.png";
import imgARepeater from "../../../../assets/png/solution/a-repeater.png";
import imgASiren from "../../../../assets/png/solution/a-siren.png";
import imgASirenExt from "../../../../assets/png/solution/a-siren-ext.png";
import imgAlarm from "../../../../assets/png/solution/alarm.png";
import imgAlarmScheme from "../../../../assets/png/solution/alarm-scheme.jpg";
import imgAlarmw from "../../../../assets/png/solution/alarmw.png";
import imgD3 from "../../../../assets/png/solution/d-3.jpg";
import imgPUps from "../../../../assets/png/solution/p-ups.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import useSolutionT from "../useSolutionT";

export default function SecurityAlarm() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c002"), href: "/solution#dir-2" },
          { label: T("common.c006") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--alarm">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgD3.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("common.c006")}</h1>
              <p className="phero__sub">{T("securityAlarm.s001")}</p>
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
                <img src={imgAPir.src} alt="" />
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
        {/* ===== Режимные меры ===== */}
        <section className="feat feat--sticky feat--last">
          <div className="wrap feat__grid">
            <div className="feat__pic rv rv--l">
              <div className="photo">
                <img
                  src={imgD3.src}
                  alt={T("securityAlarm.s002")}
                  loading="lazy"
                  data-par=""
                />
                <div className="pings" aria-hidden="true">
                  <i style={{ left: "18%", top: "70%" }} />
                  <i style={{ left: "44%", top: "60%" }} />
                  <i style={{ left: "66%", top: "66%" }} />
                  <i style={{ left: "88%", top: "74%" }} />
                </div>
                <div className="scan" aria-hidden="true" />
                <div className="hud hud--armed" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <path d="M12 3l7 3v5.500c0 4.500-3 7.500-7 9-4-1.500-7-4.500-7-9V6z" />
                    <path d="M9 12l2.200 2.200L15.500 10" />
                  </svg>
                  <span>{T("securityAlarm.s003")}</span>
                </div>
              </div>
            </div>
            <div>
              <p className="eyebrow rv">
                <span className="dot" />
                {T("securityAlarm.s004")}
              </p>
              <h2 className="rv">{T("securityAlarm.s005")}</h2>
              <p className="feat__lead rv">{T("securityAlarm.s006")}</p>
              <ul className="checks">
                <li className="rv">
                  <b>{T("securityAlarm.s007")}</b> {T("securityAlarm.s008")}
                </li>
                <li className="rv">
                  <b>{T("securityAlarm.s009")}</b> {T("securityAlarm.s010")}
                </li>
                <li className="rv">
                  <b>{T("securityAlarm.s011")}</b> {T("securityAlarm.s012")}
                </li>
                <li className="rv">
                  <b>{T("securityAlarm.s013")}</b> {T("securityAlarm.s014")}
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
                  <img src={imgAPir.src} alt="" loading="lazy" />
                  <img src={imgADoor.src} alt="" loading="lazy" />
                  <img src={imgAGlass.src} alt="" loading="lazy" />
                </div>
                <h4>{T("securityAlarm.s015")}</h4>
                <p className="comp__note">{T("securityAlarm.s016")}</p>
                <ul>
                  <li>{T("securityAlarm.s017")}</li>
                  <li>{T("securityAlarm.s018")}</li>
                  <li>{T("securityAlarm.s019")}</li>
                  <li>{T("securityAlarm.s020")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>02</em>
                <div className="comp__stage">
                  <img src={imgAlarmw.src} alt="" loading="lazy" />
                </div>
                <h4>{T("securityAlarm.s021")}</h4>
                <p className="comp__note">{T("securityAlarm.s022")}</p>
                <ul>
                  <li>{T("securityAlarm.s023")}</li>
                  <li>{T("securityAlarm.s024")}</li>
                  <li>{T("securityAlarm.s025")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>03</em>
                <div className="comp__stage">
                  <img src={imgASirenExt.src} alt="" loading="lazy" />
                  <img src={imgASiren.src} alt="" loading="lazy" />
                </div>
                <h4>{T("common.c093")}</h4>
                <p className="comp__note">{T("securityAlarm.s026")}</p>
              </article>
              <article className="comp__card rv">
                <em>04</em>
                <div className="comp__stage">
                  <img src={imgAlarm.src} alt="" loading="lazy" />
                  <img src={imgARepeater.src} alt="" loading="lazy" />
                </div>
                <h4>{T("securityAlarm.s027")}</h4>
                <p className="comp__note">{T("securityAlarm.s028")}</p>
                <ul>
                  <li>{T("securityAlarm.s029")}</li>
                  <li>{T("securityAlarm.s030")}</li>
                  <li>{T("securityAlarm.s031")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>05</em>
                <div className="comp__stage">
                  <img src={imgPUps.src} alt="" loading="lazy" />
                  <img src={imgAKeyfob.src} alt="" loading="lazy" />
                </div>
                <h4>{T("common.c091")}</h4>
                <p className="comp__note">{T("securityAlarm.s032")}</p>
                <ul>
                  <li>{T("common.c094")}</li>
                  <li>{T("securityAlarm.s033")}</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Схема ===== */}
        <section className="arch">
          <div className="wrap">
            <div className="arch__pic rv">
              {/* fm:alarm-scheme.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g fmap--wide"
                  data-links="det>pkp;pkp>snd;pkp<>ppi;pkp<>arm"
                  style={{
                    gridTemplateColumns: "1fr 1.3fr 1fr",
                    gridTemplateAreas: "'det pkp snd' 'arm pkp ppi'",
                    "--minw": "520px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgAlarmScheme.src}
                    data-cap={T("securityAlarm.s034")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode"
                    data-id="det"
                    style={{ gridArea: "det", "--st": "0" }}
                  >
                    <div className="fnode__pics">
                      <img src={imgAPir.src} alt="" loading="lazy" />
                      <img src={imgADoor.src} alt="" loading="lazy" />
                      <img src={imgAGlass.src} alt="" loading="lazy" />
                    </div>
                    <span>{T("common.c089")}</span>
                  </div>
                  <div
                    className="fnode fnode--core"
                    data-id="pkp"
                    style={{ gridArea: "pkp", "--st": "1" }}
                  >
                    <img src={imgAlarm.src} alt="" loading="lazy" />
                    <span>{T("securityAlarm.s035")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="snd"
                    style={{ gridArea: "snd", "--st": "2" }}
                  >
                    <img src={imgASiren.src} alt="" loading="lazy" />
                    <span>{T("common.c092")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="ppi"
                    style={{ gridArea: "ppi", "--st": "2" }}
                  >
                    <img src={imgARepeater.src} alt="" loading="lazy" />
                    <span>{T("securityAlarm.s036")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="arm"
                    style={{ gridArea: "arm", "--st": "0" }}
                  >
                    <img src={imgAKeyfob.src} alt="" loading="lazy" />
                    <span>{T("securityAlarm.s037")}</span>
                  </div>
                </div>
              </div>
              {/* /fm:alarm-scheme.jpg */}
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
