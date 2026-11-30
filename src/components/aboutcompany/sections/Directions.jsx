import Image from "next/image";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import { Reveal } from "../hooks";
import img from "../images";
import {
  AccessCard,
  ArrowRight,
  Box,
  Camera,
  Flame,
  Gear,
  Home,
  Panel,
  Pencil,
  Turnstile,
  Wrench,
} from "../icons";

// category — точное название раздела в каталоге сайта (одинаково для всех языков)
const CARDS = [
  {
    img: img.dirCctv,
    pos: "center",
    Icon: Camera,
    category: "Видеонаблюдение",
  },
  {
    img: img.dirFire,
    pos: "70% center",
    Icon: Flame,
    category: "Охранно-Пожарное Оборудование",
  },
  {
    img: img.dirAccess,
    pos: "center",
    Icon: AccessCard,
    category: "Системы контроля доступа",
  },
  {
    img: img.dirTurnstiles,
    pos: "center",
    Icon: Turnstile,
    category: "Турникеты и шлагбаумы",
  },
  {
    img: img.dirSmarthome,
    pos: "35% center",
    Icon: Home,
    category: "Гаджеты для дома",
  },
  {
    img: img.dirPanels,
    pos: "center top",
    Icon: Panel,
    category: "Интерактивная панель",
  },
];
const catalogUrl = (category) =>
  `/catalog/?category=${encodeURIComponent(category)}`;
const STEPS = [Pencil, Box, Wrench, Gear];
const DELAY = ["", "ac-d1", "ac-d2"];

const Directions = () => {
  const { t } = useTranslation();
  const titles = t("aboutCompany.specializations", { returnObjects: true });
  const steps = t("aboutCompany.process", { returnObjects: true });

  return (
    <section
      className="ac-block alt"
      id="directions"
      style={{ paddingTop: 90 }}
    >
      <div className="ac-wrap">
        <Reveal className="ac-head ac-rv">
          <span className="ac-eyebrow">
            {t("aboutCompany.directionsEyebrow")}
          </span>
          <h2>{t("aboutCompany.specializationTitle")}</h2>
        </Reveal>

        <div className="ac-cards">
          {CARDS.map(({ img: src, pos, Icon, category }, i) => (
            <Reveal
              key={i}
              as={Link}
              href={catalogUrl(category)}
              className={`ac-card ac-rv ${DELAY[i % 3]}`}
            >
              <span className="ac-num">{String(i + 1).padStart(2, "0")}</span>
              <div className="ac-cimg">
                <Image
                  src={src}
                  alt=""
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1000px) 50vw, 400px"
                  style={{ objectPosition: pos }}
                />
              </div>
              <div className="ac-ico">
                <Icon />
              </div>
              <h3>{Array.isArray(titles) ? titles[i] : ""}</h3>
              <span className="ac-card-link">
                {t("aboutCompany.directionsCta")}
                <ArrowRight />
              </span>
            </Reveal>
          ))}
        </div>

        <Reveal className="ac-cycle ac-rv">
          <span className="ac-prog" />
          {STEPS.map((Icon, i) => (
            <div key={i}>
              <em>
                <Icon />
              </em>
              {Array.isArray(steps) ? steps[i] : ""}
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
};

export default Directions;
