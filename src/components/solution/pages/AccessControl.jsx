"use client";
// /solution/sistemy-bezopasnosti/skud  ←  ZIP: 09. Системы контроля и управления доступом
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgAccess from "../../../../assets/png/solution/access.jpg";
import imgD2 from "../../../../assets/png/solution/d-2.jpg";
import imgPUps from "../../../../assets/png/solution/p-ups.png";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgSAnpr from "../../../../assets/png/solution/s-anpr.png";
import imgSBarrier from "../../../../assets/png/solution/s-barrier.png";
import imgSController from "../../../../assets/png/solution/s-controller.png";
import imgSExit from "../../../../assets/png/solution/s-exit.png";
import imgSFace from "../../../../assets/png/solution/s-face.png";
import imgSFinger from "../../../../assets/png/solution/s-finger.png";
import imgSGate from "../../../../assets/png/solution/s-gate.png";
import imgSLock from "../../../../assets/png/solution/s-lock.png";
import imgSReader from "../../../../assets/png/solution/s-reader.png";
import imgSReader2 from "../../../../assets/png/solution/s-reader2.png";
import imgSSwing from "../../../../assets/png/solution/s-swing.png";
import imgSTerminal from "../../../../assets/png/solution/s-terminal.png";
import imgSkudScheme from "../../../../assets/png/solution/skud-scheme.jpg";
import imgSoft from "../../../../assets/png/solution/soft.png";
import useSolutionT from "../useSolutionT";

export default function AccessControl() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c002"), href: "/solution#dir-2" },
          { label: T("common.c095") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--skud">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgD2.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("common.c095")}</h1>
              <p className="phero__sub">{T("accessControl.s001")}</p>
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
                <Link href="/solution/sistemy-bezopasnosti/videonablyudenie">
                  {T("common.c013")}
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
                <img src={imgSFace.src} alt="" />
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
                {T("accessControl.s002")}
              </p>
              <h2 style={{ marginTop: "16px" }}>{T("accessControl.s003")}</h2>
              <p className="intro__lead">{T("accessControl.s004")}</p>
            </div>
          </div>
        </section>
        {/* ===== Точки доступа ===== */}
        <section className="cond">
          <div className="wrap">
            <div className="cond__grid cond__grid--4">
              <div className="cond__card cond--ai rv">
                <div className="cond__fx" aria-hidden="true">
                  <div className="detect">
                    <b />
                    <mark>{T("accessControl.s005")}</mark>
                  </div>
                  <div className="scan" />
                  <span className="ph">
                    <img src={imgSTerminal.src} alt="" />
                  </span>
                </div>
                <em>01</em>
                <p>{T("accessControl.s006")}</p>
              </div>
              <div className="cond__card cond--link cond--pass rv">
                <div className="cond__fx" aria-hidden="true">
                  <u />
                  <i style={{ "--dl": "0.00s" }} />
                  <i style={{ "--dl": "-0.75s" }} />
                  <i style={{ "--dl": "-1.50s" }} />
                  <i style={{ "--dl": "-2.25s" }} />
                  <span className="ph">
                    <img src={imgSSwing.src} alt="" />
                  </span>
                </div>
                <em>02</em>
                <p>{T("accessControl.s007")}</p>
              </div>
              <div className="cond__card cond--ring rv">
                <div className="cond__fx" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                  <span className="ph">
                    <img src={imgSGate.src} alt="" />
                  </span>
                </div>
                <em>03</em>
                <p>{T("accessControl.s008")}</p>
              </div>
              <div className="cond__card cond--ai rv">
                <div className="cond__fx" aria-hidden="true">
                  <div className="detect">
                    <b />
                    <mark>{T("accessControl.s009")}</mark>
                  </div>
                  <div className="scan" />
                  <span className="ph">
                    <img src={imgSBarrier.src} alt="" />
                  </span>
                </div>
                <em>04</em>
                <p>{T("accessControl.s010")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Эффекты для бизнеса ===== */}
        <section className="biz">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("accessControl.s011")}
              </p>
              <h2>{T("accessControl.s012")}</h2>
            </header>
            <div className="photo biz__photo rv">
              <img
                src={imgAccess.src}
                alt={T("accessControl.s013")}
                loading="lazy"
                data-par=""
              />
              <div className="detect" aria-hidden="true">
                <b />
                <span>{T("accessControl.s014")}</span>
              </div>
              <div className="scan" aria-hidden="true" />
            </div>
            <div className="biz__grid">
              <article className="gcard rv">
                <em>01</em>
                <h3>{T("accessControl.s015")}</h3>
                <ul>
                  <li>{T("accessControl.s016")}</li>
                  <li>{T("accessControl.s017")}</li>
                </ul>
              </article>
              <article className="gcard rv">
                <em>02</em>
                <h3>{T("accessControl.s018")}</h3>
                <ul>
                  <li>{T("accessControl.s019")}</li>
                  <li>{T("accessControl.s020")}</li>
                  <li>{T("accessControl.s021")}</li>
                </ul>
              </article>
              <article className="gcard rv">
                <em>03</em>
                <h3>{T("accessControl.s022")}</h3>
                <ul>
                  <li>{T("accessControl.s023")}</li>
                  <li>{T("accessControl.s024")}</li>
                  <li>{T("accessControl.s025")}</li>
                </ul>
              </article>
              <article className="gcard rv">
                <em>04</em>
                <h3>{T("accessControl.s026")}</h3>
                <ul>
                  <li>{T("accessControl.s027")}</li>
                  <li>{T("accessControl.s028")}</li>
                </ul>
              </article>
              <article className="gcard rv">
                <em>05</em>
                <h3>{T("accessControl.s029")}</h3>
                <ul>
                  <li>{T("accessControl.s030")}</li>
                  <li>{T("accessControl.s031")}</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Компоненты ===== */}
        <section className="cond comp">
          <div className="wrap">
            <h3 className="rv">{T("common.c090")}</h3>
            <div className="comp__grid comp__grid--6">
              <article className="comp__card rv">
                <em>01</em>
                <div className="comp__stage">
                  <img src={imgSFinger.src} alt="" loading="lazy" />
                  <img src={imgSAnpr.src} alt="" loading="lazy" />
                </div>
                <h4>{T("accessControl.s032")}</h4>
                <p className="comp__note">{T("accessControl.s033")}</p>
                <ul>
                  <li>{T("accessControl.s034")}</li>
                  <li>{T("accessControl.s035")}</li>
                  <li>{T("accessControl.s036")}</li>
                  <li>{T("accessControl.s037")}</li>
                  <li>{T("accessControl.s038")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>02</em>
                <div className="comp__stage">
                  <img src={imgSReader.src} alt="" loading="lazy" />
                  <img src={imgSReader2.src} alt="" loading="lazy" />
                </div>
                <h4>{T("accessControl.s039")}</h4>
                <p className="comp__note">{T("accessControl.s040")}</p>
                <ul>
                  <li>{T("accessControl.s041")}</li>
                  <li>{T("accessControl.s042")}</li>
                  <li>{T("accessControl.s043")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>03</em>
                <div className="comp__stage">
                  <img src={imgSController.src} alt="" loading="lazy" />
                </div>
                <h4>{T("accessControl.s044")}</h4>
                <p className="comp__note">{T("accessControl.s045")}</p>
              </article>
              <article className="comp__card rv">
                <em>04</em>
                <div className="comp__stage">
                  <img src={imgSLock.src} alt="" loading="lazy" />
                  <img src={imgSSwing.src} alt="" loading="lazy" />
                </div>
                <h4>{T("accessControl.s046")}</h4>
                <p className="comp__note">{T("accessControl.s047")}</p>
                <ul>
                  <li>{T("accessControl.s048")}</li>
                  <li>{T("accessControl.s049")}</li>
                  <li>{T("accessControl.s050")}</li>
                  <li>{T("accessControl.s051")}</li>
                  <li>{T("accessControl.s052")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>05</em>
                <div className="comp__stage">
                  <img src={imgSoft.src} alt="" loading="lazy" />
                </div>
                <h4>{T("accessControl.s053")}</h4>
                <p className="comp__note">{T("accessControl.s054")}</p>
                <ul>
                  <li>{T("accessControl.s055")}</li>
                  <li>{T("accessControl.s056")}</li>
                  <li>{T("accessControl.s057")}</li>
                </ul>
              </article>
              <article className="comp__card rv">
                <em>06</em>
                <div className="comp__stage">
                  <img src={imgPUps.src} alt="" loading="lazy" />
                  <img src={imgSExit.src} alt="" loading="lazy" />
                </div>
                <h4>{T("common.c091")}</h4>
                <p className="comp__note">{T("accessControl.s058")}</p>
                <ul>
                  <li>{T("common.c094")}</li>
                  <li>{T("accessControl.s059")}</li>
                  <li>{T("accessControl.s060")}</li>
                </ul>
              </article>
            </div>
          </div>
        </section>
        {/* ===== Схема ===== */}
        <section className="arch">
          <div className="wrap">
            <div className="arch__pic rv">
              {/* fm:skud-scheme.jpg */}
              <div className="fscroll">
                <div
                  className="fmap fmap--g fmap--wide"
                  data-links="id>rd;rd<>ct;ct<>po;po<>ex"
                  style={{
                    gridTemplateColumns: "repeat(5,1fr)",
                    gridTemplateAreas: "'id rd ct po ex'",
                    "--minw": "640px",
                    "--gy": "40px",
                    "--gx": "48px",
                  }}
                >
                  <svg className="fmap__wires" aria-hidden="true" />{" "}
                  <button
                    className="fmap__orig"
                    type="button"
                    data-zoom={imgSkudScheme.src}
                    data-cap={T("accessControl.s061")}
                    aria-label={T("common.c043")}
                  />
                  <div
                    className="fnode"
                    data-id="id"
                    style={{ gridArea: "id", "--st": "0" }}
                  >
                    <svg className="fic" viewBox="0 0 24 24" aria-hidden="true">
                      <rect x="3" y="6" width="18" height="12" rx="2" />
                      <circle cx="8.5" cy="11" r="2" />
                      <path d="M5.5 15.5a3 3 0 0 1 6 0M14 10h4M14 14h4" />
                    </svg>
                    <span>ID</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="rd"
                    style={{ gridArea: "rd", "--st": "1" }}
                  >
                    <img src={imgSReader.src} alt="" loading="lazy" />
                    <span>{T("accessControl.s062")}</span>
                  </div>
                  <div
                    className="fnode fnode--core"
                    data-id="ct"
                    style={{ gridArea: "ct", "--st": "2" }}
                  >
                    <img src={imgSController.src} alt="" loading="lazy" />
                    <span>{T("accessControl.s063")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="po"
                    style={{ gridArea: "po", "--st": "3" }}
                  >
                    <img src={imgSoft.src} alt="" loading="lazy" />
                    <span>{T("accessControl.s064")}</span>
                  </div>
                  <div
                    className="fnode"
                    data-id="ex"
                    style={{ gridArea: "ex", "--st": "4" }}
                  >
                    <div className="fnode__pics">
                      <img src={imgSLock.src} alt="" loading="lazy" />
                      <img src={imgSGate.src} alt="" loading="lazy" />
                    </div>
                    <span>{T("accessControl.s065")}</span>
                  </div>
                </div>
              </div>
              {/* /fm:skud-scheme.jpg */}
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
