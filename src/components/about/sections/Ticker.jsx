import { useTranslation } from "react-i18next";

const Ticker = () => {
  const { t } = useTranslation();
  const items = t("aboutCompany.ticker", { returnObjects: true });
  const list = Array.isArray(items) ? items : [];

  return (
    <div className="ac-ticker" aria-hidden="true">
      <div className="ac-tr">
        {[...list, ...list].map((item, i) => (
          <span key={i}>{item}</span>
        ))}
      </div>
    </div>
  );
};

export default Ticker;
