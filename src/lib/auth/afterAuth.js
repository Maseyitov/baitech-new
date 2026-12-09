// Куда вернуть пользователя после входа или регистрации
// (например, кнопка «Стать дилером» → вкладка «Дилерам» в кабинете)
const KEY = "after_auth";

export const setAfterAuth = (path) => {
  try {
    sessionStorage.setItem(KEY, path);
  } catch {}
};

export const takeAfterAuth = (fallback = "/") => {
  try {
    const path = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    // Только свои страницы сайта
    if (path && path.startsWith("/") && !path.startsWith("//")) return path;
  } catch {}
  return fallback;
};
