import { useTranslation } from "react-i18next";
import { CountUp, Reveal } from "../hooks";
import { Building, Calendar, Grid, Users } from "../icons";

const ITEMS = [
  { to: 10, suffix: "+", Icon: Calendar },
  { to: 20, suffix: "+", Icon: Users },
  { to: 6, suffix: "", Icon: Grid },
  { to: 3, suffix: "", Icon: Building },
];
const DELAY = ["", "ac-d1", "ac-d2", "ac-d3"];

const Stats = () => {
  const { t } = useTranslation();
  const labels = t("aboutCompany.stats", { returnObjects: true });

  return (
    <section className="ac-stats">
      <div className="ac-wrap">
        <div className="ac-stats-grid">
          {ITEMS.map(({ to, suffix, Icon }, i) => (
            <Reveal key={i} className={`ac-stat ac-rv ${DELAY[i]}`}>
              <i className="ac-sico">
                <Icon />
              </i>
              <b>
                <CountUp to={to} />
                {suffix}
              </b>
              <span>{Array.isArray(labels) ? labels[i] : ""}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
