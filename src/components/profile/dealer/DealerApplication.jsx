"use client";
import { useState } from "react";
import Link from "next/link";
import { useTranslation } from "react-i18next";
import {
  CheckCircle2,
  Clock,
  XCircle,
  ShieldCheck,
  Loader2,
  RefreshCw,
} from "lucide-react";
import { useCreateDiller } from "@/lib/dealer/hook";
import { getApiErrorText, getDealerType } from "@/lib/dealer/api";
import { useDealerStatus, writeDealerMemory } from "@/lib/dealer/status";
import { getCustomerFromProfile } from "@/lib/cart/api/guestOrder";
import styles from "./Dealer.module.scss";

const LOCALES = { ru: "ru-RU", en: "en-GB", ky: "ru-RU" };

const formatDate = (value, lang, withTime = false) => {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  try {
    return date.toLocaleString(LOCALES[lang] || "ru-RU", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      ...(withTime ? { hour: "2-digit", minute: "2-digit" } : {}),
    });
  } catch {
    return date.toLocaleDateString("ru-RU");
  }
};

const pickEmail = (profile) =>
  [profile, profile?.user, profile?.profile]
    .map((src) => src?.email)
    .find((v) => typeof v === "string" && v.trim()) || "";

const validate = (values) => {
  const errors = {};
  if (values.fullName.trim().replace(/\s+/g, " ").length < 3)
    errors.fullName = "fullName";
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 9 || digits.length > 13) errors.phone = "phone";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "email";
  return errors;
};

// Статус заявки на дилера + форма. Используется в личном кабинете
// и на странице «Дилерам».
export default function DealerApplication({ profile }) {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const userId = profile?.id ?? profile?.user?.id;
  const status = useDealerStatus({ enabled: true, userId });
  const { mutate, isPending, error, reset } = useCreateDiller();
  const [reapply, setReapply] = useState(false);
  const [touched, setTouched] = useState(false);
  const [form, setForm] = useState({
    fullName: null,
    phone: null,
    email: null,
  });

  const customer = profile ? getCustomerFromProfile(profile) : null;
  const values = {
    fullName: form.fullName ?? customer?.name ?? "",
    phone: form.phone ?? customer?.phone ?? "",
    email: form.email ?? pickEmail(profile),
  };
  const errors = validate(values);
  const hasErrors = Object.keys(errors).length > 0;
  const tr = (key, options) => t(`profile.account.dealer.${key}`, options);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setTouched(true);
    if (hasErrors || isPending) return;
    mutate(
      {
        fullName: values.fullName.trim().replace(/\s+/g, " "),
        phone: values.phone.trim(),
        email: values.email.trim(),
      },
      {
        onSuccess: () => {
          writeDealerMemory(userId, { sentAt: new Date().toISOString() });
          setReapply(false);
          setTouched(false);
        },
      },
    );
  };

  if (status.state === "loading") {
    return (
      <div className={styles.loading}>
        <Loader2 className={styles.spin} size={20} />
        {tr("loading")}
      </div>
    );
  }

  if (status.state === "error") {
    return (
      <div className={`${styles.status} ${styles.statusRed}`}>
        <XCircle className={styles.statusIcon} />
        <div className={styles.statusBody}>
          <p className={styles.statusTitle}>{t("profile.account.error")}</p>
          <button
            type="button"
            className={styles.ghostBtn}
            onClick={() => status.refetch()}
          >
            <RefreshCw size={16} /> {tr("retry")}
          </button>
        </div>
      </div>
    );
  }

  if (status.state === "approved") {
    // Тип дилера из админки: обычный / студенческий (пусто — не показываем)
    const dealerType = getDealerType(status.data);
    const typeLabel =
      dealerType?.kind === "other"
        ? dealerType.label
        : dealerType
          ? tr(`types.${dealerType.kind}`)
          : "";
    return (
      <div className={`${styles.status} ${styles.statusGreen}`}>
        <ShieldCheck className={styles.statusIcon} />
        <div className={styles.statusBody}>
          <p className={styles.statusTitle}>{tr("approvedTitle")}</p>
          <p className={styles.statusText}>{tr("approvedText")}</p>
          {(status.data?.code || typeLabel) && (
            <div className={styles.codeRow}>
              {typeLabel && (
                <p
                  className={`${styles.code} ${dealerType?.kind === "student" ? styles.typeStudent : styles.typeRegular}`}
                >
                  {tr("typeLabel")}: <b>{typeLabel}</b>
                </p>
              )}
              {status.data?.code && (
                <p className={styles.code}>
                  {tr("dealerCode")}: <b>{status.data.code}</b>
                </p>
              )}
            </div>
          )}
          <p className={styles.listTitle}>{tr("privilegesTitle")}</p>
          <ul className={styles.privileges}>
            {(t("profile.account.dealer.privileges", {
              returnObjects: true,
            }) || []).map((item) => (
              <li key={item}>
                <CheckCircle2 size={18} />
                {item}
              </li>
            ))}
          </ul>
          <Link href="/catalog/" className={styles.primaryBtn}>
            {tr("goCatalog")}
          </Link>
        </div>
      </div>
    );
  }

  if (status.state === "pending") {
    return (
      <div className={`${styles.status} ${styles.statusBlue}`}>
        <Clock className={`${styles.statusIcon} ${styles.pulse}`} />
        <div className={styles.statusBody}>
          <p className={styles.statusTitle}>{tr("pendingTitle")}</p>
          <p className={styles.statusText}>{tr("pendingText")}</p>
          <div className={styles.meta}>
            {status.sentAt && (
              <span>
                {tr("sentAt")}: <b>{formatDate(status.sentAt, lang, true)}</b>
              </span>
            )}
            {status.reviewDeadline && (
              <span>
                {tr("reviewUntil")}:{" "}
                <b>{formatDate(status.reviewDeadline, lang)}</b>
              </span>
            )}
          </div>
        </div>
      </div>
    );
  }

  if (status.state === "rejected" && !reapply) {
    const reason = status.data?.reject_reason;
    return (
      <div className={`${styles.status} ${styles.statusRed}`}>
        <XCircle className={styles.statusIcon} />
        <div className={styles.statusBody}>
          <p className={styles.statusTitle}>{tr("rejectedTitle")}</p>
          <p className={styles.statusText}>{tr("rejectedText")}</p>
          {reason && (
            <p className={styles.reason}>
              {tr("rejectReason")}: {reason}
            </p>
          )}
          {status.canReapply ? (
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => {
                reset();
                setReapply(true);
              }}
            >
              {tr("reapply")}
            </button>
          ) : (
            <p className={styles.cooldown}>
              {tr("reapplyAfter", {
                when: formatDate(status.reapplyAt, lang, true),
              })}
            </p>
          )}
        </div>
      </div>
    );
  }

  const errorText = error ? getApiErrorText(error) || tr("errors.send") : "";
  const fieldError = (name) =>
    touched && errors[name] ? tr(`errors.${errors[name]}`) : "";

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <h3 className={styles.formTitle}>{tr("formTitle")}</h3>
      <div className={styles.fields}>
        {[
          { name: "fullName", type: "text", autoComplete: "name" },
          { name: "phone", type: "tel", autoComplete: "tel" },
          { name: "email", type: "email", autoComplete: "email" },
        ].map((field) => (
          <label
            key={field.name}
            className={`${styles.field} ${field.name === "fullName" ? styles.fieldWide : ""}`}
          >
            <span className={styles.label}>* {tr(field.name)}</span>
            <input
              name={field.name}
              type={field.type}
              autoComplete={field.autoComplete}
              value={values[field.name]}
              onChange={handleChange}
              disabled={isPending}
              className={`${styles.input} ${fieldError(field.name) ? styles.inputError : ""}`}
              placeholder={field.name === "phone" ? "+996 XXX XXX XXX" : ""}
            />
            {fieldError(field.name) && (
              <span className={styles.error}>{fieldError(field.name)}</span>
            )}
          </label>
        ))}
      </div>
      {errorText && <p className={styles.sendError}>{errorText}</p>}
      <button type="submit" className={styles.primaryBtn} disabled={isPending}>
        {isPending ? (
          <>
            <Loader2 className={styles.spin} size={18} /> {tr("sending")}
          </>
        ) : (
          tr("submit")
        )}
      </button>
      <p className={styles.consent}>{tr("consent")}</p>
    </form>
  );
}
