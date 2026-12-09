"use client";
import { useRouter } from "next/navigation";
import { useCourseText } from "../i18n";
import { getAccessToken } from "@/lib/cart/api/guestOrder";
import { setAfterAuth } from "@/lib/auth/afterAuth";
import "../styles/gallery-dealer.scss";

const DEALER_TAB = "/profile?tab=dealer";

const Ok = () => (
  <span className="bt-perk-ok" aria-hidden="true">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
      <path d="m5 12.5 4.5 4.5L19 7.5" />
    </svg>
  </span>
);

// Значки пунктов: смета, подбор оборудования, цены, сообщество
const ICONS = [
  <>
    <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
    <path d="M14 3v5h5M9 13h6M9 17h4" />
  </>,
  <>
    <path d="M3 7.5 14.5 4l2 5.5L5 13z" />
    <circle cx="9.5" cy="9" r="1.4" />
    <path d="M16.5 9.5l3.5-1v4l-3-.6M9 13l1.5 4H5v3" />
  </>,
  <>
    <path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8z" />
    <circle cx="8" cy="8" r="1.6" />
  </>,
  <>
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8" />
  </>,
];

export default function Dealer() {
  const T = useCourseText();
  const D = T.dealer;
  const router = useRouter();

  // Вошёл — сразу во вкладку «Дилерам»; нет — на регистрацию, а после неё туда же
  const becomeDealer = (e) => {
    e.preventDefault();
    if (getAccessToken()) {
      router.push(DEALER_TAB);
      return;
    }
    setAfterAuth(DEALER_TAB);
    router.push("/register");
  };

  return (
    <section className="bt-dealer" id="dealer" aria-labelledby="bt-dealer-title">
      <div className="bt-wrap">
        <div className="bt-d-grid">
          <div className="bt-d-head rv">
            <span className="bt-eyebrow">{D.eyebrow}</span>
            <h2 className="bt-h2" id="bt-dealer-title">
              {D.title}
            </h2>
            <p>{D.text}</p>
            <a className="bt-btn" href={DEALER_TAB} onClick={becomeDealer}>
              {D.cta}
            </a>
          </div>
          <ul className="bt-perks">
            {D.perks.map((perk, i) => (
              <li className="bt-perk rv" key={perk}>
                <span className="bt-perk-ic" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                    {ICONS[i % ICONS.length]}
                  </svg>
                </span>
                <h3>{perk}</h3>
                <Ok />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
