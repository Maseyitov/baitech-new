import Image from "next/image";
import { useTranslation } from "react-i18next";
import img from "../images";
import { scrollToSection } from "../hooks";

const Hero = () => {
  const { t } = useTranslation();

  return (
    <section className="ac-hero">
      <div className="ac-hero-bg">
        <Image src={img.heroBg} alt="" fill priority sizes="100vw" />
      </div>
      <span className="ac-scan" aria-hidden="true" />
      <span className="ac-dots" aria-hidden="true" />
      <span className="ac-rec" aria-hidden="true">
        <i /> REC
      </span>

      <div className="ac-wrap">
        <h1 className="ac-rv ac-d1 in">
          {t("aboutCompany.title")}
          <br />
          <span className="w">{t("aboutCompany.brandA")}</span>
          <span className="g">{t("aboutCompany.brandB")}</span>
        </h1>
        <p className="ac-lead ac-rv ac-d2 in">{t("aboutCompany.intro")}</p>
        <div className="ac-cta ac-rv ac-d3 in">
          <a
            href="#directions"
            className="ac-btn ac-btn-white"
            onClick={(e) => scrollToSection(e, "directions")}
          >
            {t("aboutCompany.heroCta.directions")}
          </a>
          <a
            href="https://wa.me/996558000222"
            target="_blank"
            rel="noopener noreferrer"
            className="ac-btn ac-btn-ghost"
          >
            {t("aboutCompany.heroCta.contact")}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Hero;
