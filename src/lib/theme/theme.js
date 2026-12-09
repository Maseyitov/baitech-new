"use client";
import { useSyncExternalStore } from "react";
import { isWinterSeason } from "../winter/winter";

const STORAGE_KEY = "theme";
const EVENT = "theme-change";

// Ставит тему до первой отрисовки, чтобы страница не мигала светлой.
// Без выбора пользователя берём тему системы.
export const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem("${STORAGE_KEY}");if(t!=="dark"&&t!=="light"){t=window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"}document.documentElement.setAttribute("data-theme",t)}catch(e){document.documentElement.setAttribute("data-theme","light")}try{var m=+new Intl.DateTimeFormat("en-US",{timeZone:"Asia/Bishkek",month:"numeric"}).format(new Date());if(m===12||m<3)document.documentElement.setAttribute("data-season","winter")}catch(e){}})();`;

const readTheme = () =>
  document.documentElement.getAttribute("data-theme") === "dark"
    ? "dark"
    : "light";

const subscribe = (callback) => {
  window.addEventListener(EVENT, callback);
  return () => window.removeEventListener(EVENT, callback);
};

export const useTheme = () =>
  useSyncExternalStore(subscribe, readTheme, () => "light");

const apply = (theme) => {
  document.documentElement.setAttribute("data-theme", theme);
  window.dispatchEvent(new Event(EVENT));
};

// Переключение с круговой «волной» из точки нажатия (где браузер умеет),
// иначе — плавная смена цветов
export const setTheme = (theme, origin) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {}

  const root = document.documentElement;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (!document.startViewTransition || reduced) {
    root.classList.add("theme-fade");
    apply(theme);
    window.setTimeout(() => root.classList.remove("theme-fade"), 450);
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(
    Math.max(x, window.innerWidth - x),
    Math.max(y, window.innerHeight - y),
  );
  const transition = document.startViewTransition(() => apply(theme));
  transition.ready
    .then(() => {
      root.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${radius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 650,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        },
      );
    })
    .catch(() => {});
};

// Если пользователь сам не выбирал тему — следуем за системой
export const followSystemTheme = () => {
  const query = window.matchMedia("(prefers-color-scheme: dark)");
  const onChange = (event) => {
    let stored = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {}
    if (stored === "dark" || stored === "light") return;
    apply(event.matches ? "dark" : "light");
  };
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
};

// Тема, которую нужно показать: выбор пользователя или тема системы
const wantedTheme = () => {
  let stored = null;
  try {
    stored = localStorage.getItem(STORAGE_KEY);
  } catch {}
  if (stored === "dark" || stored === "light") return stored;
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
};

// Страховка: если React пересоздаст <html> (например, после ошибки
// восстановления разметки) и атрибут темы пропадёт — сразу ставим его обратно
export const guardTheme = () => {
  const root = document.documentElement;
  const restore = () => {
    if (!root.getAttribute("data-theme")) apply(wantedTheme());
    if (isWinterSeason() && root.getAttribute("data-season") !== "winter")
      root.setAttribute("data-season", "winter");
  };
  restore();
  const observer = new MutationObserver(restore);
  observer.observe(root, {
    attributes: true,
    attributeFilter: ["data-theme", "data-season"],
  });
  return () => observer.disconnect();
};
