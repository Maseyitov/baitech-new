"use client";
import { useTranslation } from "react-i18next";
import { Handshake } from "lucide-react";
import DealerApplication from "./DealerApplication";
import styles from "./Dealer.module.scss";

export default function DealerTab({ profile }) {
  const { t } = useTranslation();
  const steps = t("profile.account.dealer.steps", { returnObjects: true });

  return (
    <div className={styles.tab}>
      <div className={styles.intro}>
        <span className={styles.introIcon}>
          <Handshake size={28} />
        </span>
        <div>
          <h3 className={styles.introTitle}>
            {t("profile.account.dealer.introTitle")}
          </h3>
          <p className={styles.introText}>
            {t("profile.account.dealer.introText")}
          </p>
        </div>
      </div>

      <h3 className={styles.stepsTitle}>
        {t("profile.account.dealer.stepsTitle")}
      </h3>
      <ol className={styles.steps}>
        {(Array.isArray(steps) ? steps : []).map((step, index) => (
          <li
            key={step.title}
            className={styles.step}
            style={{ animationDelay: `${index * 70}ms` }}
          >
            <span className={styles.stepNum}>{index + 1}</span>
            <div>
              <p className={styles.stepTitle}>{step.title}</p>
              <p className={styles.stepText}>{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <DealerApplication profile={profile} />
    </div>
  );
}
