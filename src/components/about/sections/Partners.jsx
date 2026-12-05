import Image from "next/image";
import { useTranslation } from "react-i18next";
import { Reveal } from "../hooks";
import img from "../images";
import { Check, Handshake, ShieldCheck } from "../icons";

const Partners = () => {
  const { t } = useTranslation();
  const p = (k, o) => t(`aboutCompany.partners.${k}`, o);
  const chips = p("chips", { returnObjects: true });

  return (
    <section className="ac-block alt" id="partners">
      <div className="ac-wrap ac-split">
        <Reveal className="ac-rv">
          <span className="ac-eyebrow">{p("eyebrow")}</span>
          <h2>{p("title")}</h2>
          <p>{p("text")}</p>
          <div className="ac-chips">
            {(Array.isArray(chips) ? chips : []).map((c, i) => (
              <span
                key={i}
                className="ac-chip"
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <Check />
                {c}
              </span>
            ))}
          </div>
          <div className="ac-note">{p("note")}</div>
        </Reveal>

        <Reveal className="ac-collage ac-rv ac-d1">
          <div className="ac-dotsdeco" />
          <div className="ac-ph main">
            <Image
              src={img.partnersMain}
              alt={p("imgMain")}
              fill
              sizes="(max-width: 1000px) 90vw, 520px"
              style={{ objectPosition: "62% center" }}
            />
          </div>
          <div className="ac-ph sub">
            <Image
              src={img.partnersSub}
              alt={p("imgSub")}
              fill
              sizes="(max-width: 1000px) 45vw, 280px"
            />
          </div>

          <div className="ac-fcard f1">
            <i>
              <ShieldCheck />
            </i>
            <div>
              <b>{p("original.title")}</b>
              <span>{p("original.sub")}</span>
            </div>
          </div>
          <div className="ac-fcard f2 ac-brandcard">
            <small>{p("partnersLabel")}</small>
            <div>
              <Image src={img.logoHikvision} alt="Hikvision" className="hik" />
              <Image src={img.logoDahua} alt="Dahua" className="dahua" />
            </div>
          </div>
          <div className="ac-fcard f3">
            <i>
              <Handshake />
            </i>
            <div>
              <b>{p("dealer.title")}</b>
              <span>{p("dealer.sub")}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Partners;
