"use client";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, Package, FileText, CheckCircle2 } from "lucide-react";
import { useTranslation } from "react-i18next";
import styles from "./Saved.module.scss";
import { saveEstimate } from "@/lib/cart/savedEstimates";

// Окно «Сохранить»: название и что сохраняем — список товаров или смету
export default function SaveEstimateModal({ rows, customerName, onClose }) {
  const { t } = useTranslation();
  const [title, setTitle] = useState("");
  const [kind, setKind] = useState("smeta");
  const [error, setError] = useState("");
  const [saved, setSaved] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    inputRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      root.style.overflow = prev;
    };
  }, [onClose]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError(
        t("savedEstimates.nameRequired", {
          defaultValue: "Напишите название, чтобы потом легко найти",
        }),
      );
      inputRef.current?.focus();
      return;
    }
    const entry = saveEstimate({ title, kind, rows, customerName });
    if (!entry) {
      setError(
        t("savedEstimates.saveError", {
          defaultValue: "Не удалось сохранить. Проверьте, что браузер не в режиме инкогнито.",
        }),
      );
      return;
    }
    setSaved(entry);
  };

  const kinds = [
    {
      id: "smeta",
      icon: FileText,
      label: t("savedEstimates.kindSmeta", { defaultValue: "Смета" }),
      hint: t("savedEstimates.kindSmetaHint", {
        defaultValue: "Документ: печать, PDF и Excel",
      }),
    },
    {
      id: "goods",
      icon: Package,
      label: t("savedEstimates.kindGoods", { defaultValue: "Товары" }),
      hint: t("savedEstimates.kindGoodsHint", {
        defaultValue: "Список, который можно вернуть в корзину",
      }),
    },
  ];

  return createPortal(
    <div
      className={styles.overlay}
      onMouseDown={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        className={styles.modal}
        role="dialog"
        aria-modal="true"
        aria-labelledby="save-estimate-title"
      >
        <button
          type="button"
          className={styles.close}
          onClick={onClose}
          aria-label={t("savedEstimates.close", { defaultValue: "Закрыть" })}
        >
          <X size={20} />
        </button>

        {saved ? (
          <div className={styles.done}>
            <CheckCircle2 size={44} className={styles.doneIcon} />
            <h3 id="save-estimate-title">
              {t("savedEstimates.savedTitle", { defaultValue: "Сохранено" })}
            </h3>
            <p>
              «{saved.title}» —{" "}
              {t("savedEstimates.savedText", {
                defaultValue:
                  "найти можно в разделе «Сохранённые сметы» внизу корзины.",
              })}
            </p>
            <div className={styles.doneActions}>
              <Link href="/smety" className={styles.primary}>
                {t("savedEstimates.open", {
                  defaultValue: "Открыть сохранённые",
                })}
              </Link>
              <button type="button" className={styles.ghost} onClick={onClose}>
                {t("savedEstimates.back", { defaultValue: "Вернуться в корзину" })}
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate>
            <h3 id="save-estimate-title" className={styles.title}>
              {t("savedEstimates.saveTitle", { defaultValue: "Сохранить" })}
            </h3>
            <p className={styles.lead}>
              {t("savedEstimates.saveLead", {
                count: rows.length,
                defaultValue: "Позиций: {{count}}. Сохранится на этом устройстве.",
              })}
            </p>

            <label className={styles.field}>
              <span>
                {t("savedEstimates.nameLabel", {
                  defaultValue: "Под каким названием сохранить",
                })}
              </span>
              <input
                ref={inputRef}
                value={title}
                maxLength={80}
                onChange={(e) => {
                  setTitle(e.target.value);
                  setError("");
                }}
                placeholder={t("savedEstimates.namePlaceholder", {
                  defaultValue: "Например: Офис на Токтогула",
                })}
              />
            </label>

            <div
              className={styles.kinds}
              role="radiogroup"
              aria-label={t("savedEstimates.kindLabel", {
                defaultValue: "Что сохранить",
              })}
            >
              {kinds.map(({ id, icon: Icon, label, hint }) => (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={kind === id}
                  className={`${styles.kind} ${kind === id ? styles.kindActive : ""}`}
                  onClick={() => setKind(id)}
                >
                  <Icon size={20} />
                  <b>{label}</b>
                  <small>{hint}</small>
                </button>
              ))}
            </div>

            {error && <p className={styles.error}>{error}</p>}

            <button type="submit" className={styles.primary}>
              {t("savedEstimates.saveButton", { defaultValue: "Сохранить" })}
            </button>
          </form>
        )}
      </div>
    </div>,
    document.body,
  );
}
