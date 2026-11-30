import { useTranslation } from "react-i18next";
import { Reveal } from "../hooks";
import { Cap, Clock, Phone, Pin } from "../icons";

const PHONE_SHOP = "+996 558 000 222";
const PHONE_ACADEMY = "+996 505 406 805";
const tel = (n) => `tel:${n.replace(/\s/g, "")}`;
const MAP_URL =
  "https://2gis.kg/bishkek/search/%D0%91%D0%B0%D0%B9%D1%82%D0%B5%D1%85";

const Contacts = () => {
  const { t } = useTranslation();
  const c = (k) => t(`aboutCompany.contacts.${k}`);

  return (
    <section className="ac-block ac-contacts" id="contacts">
      <div className="ac-wrap">
        <Reveal className="ac-contact ac-rv">
          <div style={{ position: "relative" }}>
            <span className="ac-eyebrow">{c("eyebrow")}</span>
            <h2>{c("title")}</h2>
            <p className="ac-addr">
              <Pin />
              <span>
                {c("address1")}
                <br />
                {c("address2")}
              </span>
            </p>
            <div className="ac-cta">
              <a
                href="https://wa.me/996558000222"
                target="_blank"
                rel="noopener noreferrer"
                className="ac-btn ac-btn-white"
              >
                WhatsApp
              </a>
              <a
                href="https://t.me/+996558000222"
                target="_blank"
                rel="noopener noreferrer"
                className="ac-btn ac-btn-ghost"
              >
                Telegram
              </a>
              <a
                href={MAP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="ac-btn ac-btn-ghost"
              >
                {c("map")}
              </a>
            </div>
          </div>

          <div className="ac-cinfo">
            <div>
              <i className="ac-cico">
                <Phone />
              </i>
              <small>{c("shop")}</small>
              <b>
                <a href={tel(PHONE_SHOP)}>{PHONE_SHOP}</a>
              </b>
            </div>
            <div>
              <i className="ac-cico">
                <Cap />
              </i>
              <small>{c("academy")}</small>
              <b>
                <a href={tel(PHONE_ACADEMY)}>{PHONE_ACADEMY}</a>
              </b>
            </div>
            <div>
              <i className="ac-cico">
                <Clock />
              </i>
              <small>{c("hoursLabel")}</small>
              <b>{c("hours")}</b>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contacts;
