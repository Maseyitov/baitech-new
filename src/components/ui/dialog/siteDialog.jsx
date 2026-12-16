"use client";
// Окно подтверждения/сообщения внутри сайта вместо системных confirm()/alert(),
// которые браузер показывает вверху страницы.
//   if (await siteConfirm({ text: "Удалить?", danger: true })) { ... }
//   await siteAlert({ text: "Не удалось сохранить" });
import { useEffect, useRef, useState } from "react";
import { createRoot } from "react-dom/client";
import i18n from "i18next";
import { AlertTriangle, Info } from "lucide-react";
import styles from "./SiteDialog.module.scss";

const CLOSE_MS = 180;

function SiteDialog({
  kind,
  title,
  text,
  okText,
  cancelText,
  danger,
  onDone,
}) {
  const [closing, setClosing] = useState(false);
  const okRef = useRef(null);
  const isConfirm = kind === "confirm";

  const close = (result) => {
    if (closing) return;
    setClosing(true);
    setTimeout(() => onDone(result), CLOSE_MS);
  };

  // Фокус на главной кнопке, страница под окном не прокручивается.
  // Место под полосу прокрутки оставляем, чтобы страница не сдвигалась вбок.
  useEffect(() => {
    okRef.current?.focus();
    const root = document.documentElement;
    const body = document.body;
    const prev = {
      overflow: body.style.overflow,
      gutter: root.style.scrollbarGutter,
      padding: body.style.paddingRight,
    };
    const scrollbar = window.innerWidth - root.clientWidth;
    const hasGutter =
      typeof CSS !== "undefined" && CSS.supports?.("scrollbar-gutter", "stable");
    if (scrollbar > 0) {
      if (hasGutter) root.style.scrollbarGutter = "stable";
      else body.style.paddingRight = `${scrollbar}px`;
    }
    body.style.overflow = "hidden";
    return () => {
      body.style.overflow = prev.overflow;
      root.style.scrollbarGutter = prev.gutter;
      body.style.paddingRight = prev.padding;
    };
  }, []);

  const Icon = danger ? AlertTriangle : Info;

  return (
    <div
      className={`${styles.overlay} ${closing ? styles.closing : ""}`}
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) close(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") close(false);
      }}
    >
      <div
        className={styles.box}
        role={isConfirm ? "alertdialog" : "dialog"}
        aria-modal="true"
        aria-labelledby={title ? "site-dialog-title" : undefined}
        aria-describedby="site-dialog-text"
      >
        <span className={`${styles.icon} ${danger ? styles.iconDanger : ""}`}>
          <Icon size={24} />
        </span>
        {title && (
          <h3 id="site-dialog-title" className={styles.title}>
            {title}
          </h3>
        )}
        <p id="site-dialog-text" className={styles.text}>
          {text}
        </p>
        <div className={styles.actions}>
          {isConfirm && (
            <button
              type="button"
              className={styles.cancel}
              onClick={() => close(false)}
            >
              {cancelText}
            </button>
          )}
          <button
            ref={okRef}
            type="button"
            className={`${styles.ok} ${danger ? styles.okDanger : ""}`}
            onClick={() => close(true)}
          >
            {okText}
          </button>
        </div>
      </div>
    </div>
  );
}

const tr = (key, fallback) => i18n.t(key, { defaultValue: fallback });

const open = (options) =>
  new Promise((resolve) => {
    if (typeof document === "undefined") {
      resolve(false);
      return;
    }
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);
    const done = (result) => {
      root.unmount();
      host.remove();
      resolve(result);
    };
    root.render(<SiteDialog {...options} onDone={done} />);
  });

const normalize = (options) =>
  typeof options === "string" ? { text: options } : options || {};

// Подтверждение: true — «Да», false — «Отмена», Esc или клик мимо окна
export const siteConfirm = (options) => {
  const o = normalize(options);
  return open({
    kind: "confirm",
    ...o,
    okText: o.okText || tr("dialog.ok", "ОК"),
    cancelText: o.cancelText || tr("dialog.cancel", "Отмена"),
  }).then(Boolean);
};

// Сообщение с одной кнопкой «Понятно»
export const siteAlert = (options) => {
  const o = normalize(options);
  return open({
    kind: "alert",
    ...o,
    okText: o.okText || tr("dialog.gotIt", "Понятно"),
  }).then(() => undefined);
};
