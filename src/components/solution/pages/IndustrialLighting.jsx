"use client";
// /solution/elektrooborudovanie/promyshlennoe-osveshchenie  ←  ZIP: 13. Современные системы промышленного освещения
// Дизайн из ZIP «Байтех — страницы по папкам». Тексты — в переводах (ключ solutionPages), анимации — в SolutionEffects.
import Link from "next/link";
import SolutionShell from "../SolutionShell";
import SolutionBreadcrumbs from "./SolutionBreadcrumbs";

// картинки — assets/png/solution
import imgCtrl1 from "../../../../assets/png/solution/ctrl1.jpg";
import imgD3 from "../../../../assets/png/solution/d-3.jpg";
import imgEnergy from "../../../../assets/png/solution/energy.jpg";
import imgParking from "../../../../assets/png/solution/parking.jpg";
import imgPlant from "../../../../assets/png/solution/plant.jpg";
import imgPlant1 from "../../../../assets/png/solution/plant1.jpg";
import imgPower2 from "../../../../assets/png/solution/power2.jpg";
import imgSub1 from "../../../../assets/png/solution/sub1.jpg";
import imgSub2 from "../../../../assets/png/solution/sub2.jpg";
import useSolutionT from "../useSolutionT";

export default function IndustrialLighting() {
  const T = useSolutionT();

  return (
    <>
      <SolutionBreadcrumbs
        items={[
          { label: T("common.home"), href: "/" },
          { label: T("common.c001"), href: "/solution" },
          { label: T("common.c017"), href: "/solution#dir-3" },
          { label: T("common.c020") },
        ]}
      />
      <SolutionShell sub>
        {/* ===== Первый экран ===== */}
        <section className="phero phero--long phero--light">
          <div
            className="phero__bg"
            aria-hidden="true"
            style={{ backgroundImage: `url(${imgEnergy.src})` }}
          />
          <div className="phero__shade" aria-hidden="true" />
          <div className="hero__grid" aria-hidden="true" />
          <div className="wrap phero__in">
            <div>
              <h1>{T("industrialLighting.s001")}</h1>
              <p className="phero__sub">{T("industrialLighting.s002")}</p>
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
              <nav className="rel" aria-label={T("common.c097")}>
                <Link href="/solution/elektrooborudovanie/kabelnesushchie-sistemy">
                  {T("common.c018")}
                </Link>{" "}
                <Link href="/solution/elektrooborudovanie/sistemy-elektropitaniya">
                  {T("common.c019")}
                </Link>{" "}
                <Link href="/solution/elektrooborudovanie/monitoring-i-kontrol">
                  {T("common.c021")}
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
              <div className="phero__glass phero__glass--photo">
                <img src={imgD3.src} alt="" />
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
        {/* ===== Преимущества ===== */}
        <section className="cond cond--gap">
          <div className="wrap">
            <div className="cond__grid cond__grid--4">
              <div className="cond__card rv">
                <div className="cond__fx cond__fx--photo" aria-hidden="true">
                  <img
                    className="bgp"
                    src={imgPlant1.src}
                    alt=""
                    loading="lazy"
                  />
                  <div className="sweep" />
                </div>
                <em>01</em>
                <h3>{T("industrialLighting.s003")}</h3>
                <p className="cond__txt">{T("industrialLighting.s004")}</p>
              </div>
              <div className="cond__card rv">
                <div className="cond__fx cond__fx--photo" aria-hidden="true">
                  <img
                    className="bgp"
                    src={imgPower2.src}
                    alt=""
                    loading="lazy"
                  />
                  <div className="sweep" />
                </div>
                <em>02</em>
                <h3>{T("industrialLighting.s005")}</h3>
                <p className="cond__txt">{T("industrialLighting.s006")}</p>
              </div>
              <div className="cond__card rv">
                <div className="cond__fx cond__fx--photo" aria-hidden="true">
                  <img
                    className="bgp"
                    src={imgSub1.src}
                    alt=""
                    loading="lazy"
                  />
                  <div className="sweep" />
                </div>
                <em>03</em>
                <h3>{T("industrialLighting.s007")}</h3>
                <p className="cond__txt">{T("industrialLighting.s008")}</p>
              </div>
              <div className="cond__card rv">
                <div className="cond__fx cond__fx--photo" aria-hidden="true">
                  <img
                    className="bgp"
                    src={imgSub2.src}
                    alt=""
                    loading="lazy"
                  />
                  <div className="sweep" />
                </div>
                <em>04</em>
                <h3>{T("industrialLighting.s009")}</h3>
                <p className="cond__txt">{T("industrialLighting.s010")}</p>
              </div>
            </div>
          </div>
        </section>
        {/* ===== Системы освещения ===== */}
        <section className="kcat lsys">
          <div className="wrap">
            <header className="shead rv">
              <p className="eyebrow">
                <span className="dot" />
                {T("industrialLighting.s011")}
              </p>
              <h2>{T("industrialLighting.s012")}</h2>
              <p>{T("industrialLighting.s013")}</p>
            </header>
            <div className="ltiles">
              <div className="tile tile--lamp rv">
                <img src={imgParking.src} alt="" loading="lazy" />
                <div>
                  <h4>{T("industrialLighting.s014")}</h4>
                </div>
              </div>
              <div className="tile tile--lamp rv">
                <img src={imgD3.src} alt="" loading="lazy" />
                <div>
                  <h4>{T("industrialLighting.s015")}</h4>
                </div>
              </div>
              <div className="tile tile--lamp rv">
                <img src={imgCtrl1.src} alt="" loading="lazy" />
                <div>
                  <h4>{T("industrialLighting.s016")}</h4>
                </div>
              </div>
            </div>
            <ul className="checks checks--grid">
              <li className="rv">{T("industrialLighting.s017")}</li>
              <li className="rv">{T("industrialLighting.s018")}</li>
              <li className="rv">{T("industrialLighting.s019")}</li>
              <li className="rv">{T("industrialLighting.s020")}</li>
              <li className="rv">{T("industrialLighting.s021")}</li>
              <li className="rv">
                <b>{T("industrialLighting.s022")}</b>
              </li>
            </ul>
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
