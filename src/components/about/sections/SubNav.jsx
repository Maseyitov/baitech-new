import { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { cx, scrollToSection, useActiveSection } from "../hooks";

const IDS = ["directions", "goal", "partners", "team", "values"];

const SubNav = () => {
  const { t } = useTranslation();
  const active = useActiveSection(IDS);
  const pillsRef = useRef(null);

  // на телефоне подкручиваем полоску, чтобы активный пункт был виден
  useEffect(() => {
    const box = pillsRef.current;
    if (!box || box.scrollWidth <= box.clientWidth) return;
    const el = box.querySelector("a.on");
    if (!el) {
      box.scrollTo({ left: 0, behavior: "smooth" });
      return;
    }
    const left = el.offsetLeft - (box.clientWidth - el.offsetWidth) / 2;
    box.scrollTo({ left, behavior: "smooth" });
  }, [active]);

  return (
    <nav className="ac-subnav" aria-label={t("aboutCompany.title")}>
      <div className="ac-wrap">
        <div className="ac-subnav-pills" ref={pillsRef}>
          {IDS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              className={cx(active === id && "on")}
              onClick={(e) => scrollToSection(e, id)}
            >
              {t(`aboutCompany.subnav.${id}`)}
            </a>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default SubNav;
