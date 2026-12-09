import styles from "./WinterLogo.module.scss";

const SRC = "/images/winter-logo/";

// Положение слоёв в процентах от всего логотипа; ox — точка подвеса по ширине слоя
const TOYS = [
  { name: "orn", left: 17.9, top: 71.514, width: 5.95, ox: 53.4, time: 3.4, delay: -1.2 },
  { name: "star", left: 45.5, top: 49.225, width: 4.8, ox: 56.1, time: 2.6, delay: -0.4 },
  { name: "tree", left: 53.75, top: 35.995, width: 5.35, ox: 49.5, time: 3.1, delay: -2 },
  { name: "ginger", left: 62, top: 35.995, width: 6, ox: 49.6, time: 2.8, delay: -0.9 },
  { name: "red", left: 72.9, top: 53.754, width: 4.45, ox: 47.8, time: 2.3, delay: -1.6 },
];

const HAT = { left: 2.55, top: 2.503, width: 15.5 };

const place = ({ left, top, width }) => ({
  left: `${left}%`,
  top: `${top}%`,
  width: `${width}%`,
});

// Новогодний логотип: шапка приподнимается, игрушки покачиваются.
// dark — светлые буквы для тёмного фона (подвал); иначе следует теме сайта.
export default function WinterLogo({ dark = false, className = "" }) {
  return (
    <span
      className={`${styles.logo} ${dark ? styles.dark : ""} ${className}`}
      role="img"
      aria-label="Байтех"
      data-snow-skip=""
    >
      <img className={styles.day} src={`${SRC}base.webp`} alt="" draggable="false" />
      <img className={styles.night} src={`${SRC}base-dark.webp`} alt="" draggable="false" />
      {TOYS.map((toy) => (
        <img
          key={toy.name}
          className={styles.toy}
          src={`${SRC}${toy.name}.webp`}
          alt=""
          draggable="false"
          style={{
            ...place(toy),
            transformOrigin: `${toy.ox}% 0`,
            animationDuration: `${toy.time}s`,
            animationDelay: `${toy.delay}s`,
          }}
        />
      ))}
      <img
        className={styles.hat}
        src={`${SRC}hat.webp`}
        alt=""
        draggable="false"
        style={place(HAT)}
      />
    </span>
  );
}
