import styles from "./WinterLogo.module.scss";

const SRC = "/images/winter-logo/";

// Положение слоёв в процентах от всего логотипа;
// ox/oy — точка подвеса (верх ниточки) внутри слоя
const TOYS = [
  { name: "b1", left: 20.25, top: 70.588, width: 6.45, ox: 49.6, oy: 2.7, time: 3.4, delay: -1.2 },
  { name: "b2", left: 46.5, top: 54.441, width: 4.85, ox: 49.5, oy: 2.1, time: 2.7, delay: -0.4 },
  { name: "b3", left: 53.55, top: 39.908, width: 7.55, ox: 49.7, oy: 1, time: 3.6, delay: -2 },
  { name: "b4", left: 62.6, top: 39.908, width: 5.95, ox: 49.6, oy: 1.9, time: 3.1, delay: -0.9 },
  { name: "b5", left: 73.45, top: 56.517, width: 3.85, ox: 49.4, oy: 3.3, time: 2.4, delay: -1.6 },
  { name: "pair", left: 79.3, top: 68.512, width: 6.8, ox: 41.2, oy: 1.8, time: 3.3, delay: -2.6 },
  { name: "b6", left: 89.4, top: 33.795, width: 8.65, ox: 49.7, oy: 1.7, time: 3.9, delay: -0.2 },
];

const HAT = { left: 1.75, top: 6.344, width: 20 };

const place = ({ left, top, width }) => ({
  left: `${left}%`,
  top: `${top}%`,
  width: `${width}%`,
});

// Новогодний логотип: шапка приподнимается, шары качаются на ниточках.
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
            transformOrigin: `${toy.ox}% ${toy.oy}%`,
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
