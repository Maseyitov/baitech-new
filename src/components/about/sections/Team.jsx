import Image from "next/image";
import { useTranslation } from "react-i18next";
import { CountUp, Reveal } from "../hooks";
import img from "../images";
import {
  Calculator,
  Chart,
  Hardhat,
  Megaphone,
  Pencil,
  Route,
  Users,
  Wrench,
} from "../icons";

const DEPT_ICONS = [Hardhat, Pencil, Wrench, Chart, Megaphone, Calculator];
const list = (v) => (Array.isArray(v) ? v : []);

const Team = () => {
  const { t } = useTranslation();
  const m = (k, o) => t(`aboutCompany.team.${k}`, o);
  const depts = list(m("depts", { returnObjects: true }));

  return (
    <section className="ac-block" id="team">
      <div className="ac-wrap ac-split rev">
        <Reveal className="ac-rv ac-d1">
          <span className="ac-eyebrow">{m("eyebrow")}</span>
          <h2>{m("title")}</h2>
          <p>{m("text")}</p>

          <Reveal className="ac-depts">
            {depts.map((d, i) => {
              const Icon = DEPT_ICONS[i] || Users;
              return (
                <span key={i} style={{ transitionDelay: `${i * 0.06}s` }}>
                  <Icon />
                  {d}
                </span>
              );
            })}
          </Reveal>

          <p style={{ marginTop: 30 }}>{m("text2")}</p>
        </Reveal>

        <Reveal className="ac-collage team ac-rv">
          <div className="ac-dotsdeco" />
          <div className="ac-ph main">
            <Image
              src={img.teamMain}
              alt={m("imgMain")}
              fill
              sizes="(max-width: 1000px) 90vw, 520px"
            />
          </div>
          <div className="ac-ph sub">
            <Image
              src={img.teamSub}
              alt={m("imgSub")}
              fill
              sizes="(max-width: 1000px) 45vw, 280px"
            />
          </div>
          <div className="ac-fcard f1 big">
            <i>
              <Users />
            </i>
            <div>
              <b>
                <CountUp to={20} />+
              </b>
              <span>{m("specialists")}</span>
            </div>
          </div>
          <div className="ac-fcard f3">
            <i>
              <Route />
            </i>
            <div>
              <b>{m("allStages.title")}</b>
              <span>{m("allStages.sub")}</span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Team;
