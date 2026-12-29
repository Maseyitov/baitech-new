import axios from "axios";
import { localize } from "./localize";

const DIRECT_URL = process.env.NEXT_PUBLIC_API_URL || "https://baitech.kg/";

// В браузере не на baitech.kg (Vercel, localhost) ходим в API через свой
// прокси /backend/: напрямую чужой домен не пускает CORS, а cookie гостевой
// корзины (cart_token, SameSite=Lax) браузер на другой сайт не отправляет.
const USE_PROXY =
  typeof window !== "undefined" &&
  (process.env.NEXT_PUBLIC_USE_PROXY === "1" ||
    !/(^|\.)baitech\.kg$/i.test(window.location.hostname));

export const BASE_URL = USE_PROXY ? "/backend/" : DIRECT_URL;

// Через прокси бэк отдаёт ссылки на картинки вида https://localhost:3000/media/...
// Возвращаем их на настоящий домен
const fixProxyUrl = (value) => {
  if (!USE_PROXY || typeof value !== "string") return value;
  const host = window.location.host;
  if (value.startsWith(`https://${host}/`) || value.startsWith(`http://${host}/`)) {
    const root = DIRECT_URL.endsWith("/") ? DIRECT_URL : `${DIRECT_URL}/`;
    return value.replace(/^https?:\/\/[^/]+\//, root);
  }
  return value;
};

export const WSS_URL = "baitech";

const TOKEN_KEYS = ["accessToken", "access_token", "accesToken", "acces_token"];

// Единая проверка: вошёл ли пользователь (токен в localStorage)
export const getAccessToken = () => {
  if (typeof window === "undefined") return null;
  const adminToken = localStorage.getItem("adminToken");
  if (adminToken && adminToken !== "undefined" && adminToken !== "null") {
    return adminToken;
  }
  for (const key of TOKEN_KEYS) {
    const value = localStorage.getItem(key);
    if (value && value !== "undefined" && value !== "null") return value;
  }
  return null;
};

export const isLoggedIn = () => !!getAccessToken();

const clearAuthTokens = () => {
  [
    ...TOKEN_KEYS,
    "refresh_token",
    "adminToken",
    "adminRefreshToken",
    "isAdmin",
    "userRole",
    "user",
  ].forEach((key) => localStorage.removeItem(key));
};

// Данные внутри токена (id покупателя, срок действия)
export const getTokenPayload = (token = getAccessToken()) => {
  try {
    const part = token.split(".")[1];
    return JSON.parse(atob(part.replace(/-/g, "+").replace(/_/g, "/")));
  } catch {
    return null;
  }
};

const isExpired = (token) => {
  const exp = getTokenPayload(token)?.exp;
  return Boolean(exp) && exp * 1000 < Date.now();
};

const SESSION_CHECK_MS = 60 * 1000;
let sessionCheck = null; // { token, at, promise }

// Действует ли ещё вход: спрашиваем бэк один раз на все запросы сразу.
// Выходим из аккаунта, только если он сам отвечает 401 на профиль, —
// случайная ошибка одного запроса или сбой сети вход не сбрасывает.
const dropDeadSession = (token) => {
  const isFresh =
    sessionCheck?.token === token &&
    Date.now() - sessionCheck.at < SESSION_CHECK_MS;

  if (!isFresh) {
    const promise = axios
      .get(`${BASE_URL}api/profile/me/`, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: 10000,
      })
      .then(
        () => false,
        (error) => error.response?.status === 401,
      )
      .then((isDead) => {
        // Пока проверяли, человек мог войти заново
        if (isDead && getAccessToken() === token) {
          clearAuthTokens();
          window.dispatchEvent(new Event("authChange"));
        }
        return isDead;
      });
    sessionCheck = { token, at: Date.now(), promise };
  }
  return sessionCheck.promise;
};

export const $api = axios.create({
  baseURL: BASE_URL,
  // Гостевая корзина хранится в cookie cart_token — без этого бэк её не увидит
  withCredentials: true,
});

$api.interceptors.request.use(
  (config) => {
    if (!config.headers.Authorization) {
      const token = getAccessToken();
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
        config._autoAuth = true;
        // С истёкшим токеном бэк молча отдаёт товары как гостю, без 401
        if (isExpired(token)) dropDeadSession(token);
      }
    }

    if (typeof window !== "undefined") {
      const currentLanguage = localStorage.getItem("language") || "ru";
      config.headers["Accept-Language"] = currentLanguage;
    }

    config.headers["ngrok-skip-browser-warning"] = "true";

    return config;
  },
  (error) => Promise.reject(error),
);

$api.interceptors.response.use(
  (response) => {
    const data = response.data;
    // Файлы (квитанция PNG) не переводим — иначе они ломаются
    if (
      (typeof Blob !== "undefined" && data instanceof Blob) ||
      (typeof ArrayBuffer !== "undefined" && data instanceof ArrayBuffer)
    ) {
      return response;
    }

    const lang =
      (typeof window !== "undefined" && localStorage.getItem("language")) ||
      "ru";

    response.data = localize(data, lang, fixProxyUrl);
    return response;
  },
  async (error) => {
    const config = error.config;

    // _keepAuth: 401 здесь значит «нет прав», а не «токен протух» — не выходим
    if (
      error.response?.status === 401 &&
      typeof window !== "undefined" &&
      !config?._keepAuth
    ) {
      const token = getAccessToken();
      const isLoggedOut = !token || (await dropDeadSession(token));

      // Токен протух — запрос к корзине повторяем уже как гость
      const isCartRequest = String(config?.url || "").includes("/cart/");
      if (
        isLoggedOut &&
        config &&
        config._autoAuth &&
        !config._retriedAsGuest &&
        isCartRequest
      ) {
        config._retriedAsGuest = true;
        config._autoAuth = false;
        if (typeof config.headers?.delete === "function") {
          config.headers.delete("Authorization");
        } else if (config.headers) {
          delete config.headers.Authorization;
        }
        return $api(config);
      }
    }

    return Promise.reject(error);
  },
);
