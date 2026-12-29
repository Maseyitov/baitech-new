import axios from "axios";
import { BASE_URL, DIRECT_URL, USE_PROXY } from "./baseUrl";
import { localize } from "./localize";
import {
  getAccessToken,
  isAccessDead,
  needsRenewal,
  rememberServerTime,
  renewSession,
} from "./session";

export { BASE_URL } from "./baseUrl";
export { getAccessToken, isLoggedIn } from "./session";

// Через прокси бэк отдаёт ссылки на картинки вида https://localhost:3000/media/...
// Возвращаем их на настоящий домен
const fixProxyUrl = (value) => {
  if (!USE_PROXY || typeof value !== "string") return value;
  const host = window.location.host;
  if (
    value.startsWith(`https://${host}/`) ||
    value.startsWith(`http://${host}/`)
  ) {
    const root = DIRECT_URL.endsWith("/") ? DIRECT_URL : `${DIRECT_URL}/`;
    return value.replace(/^https?:\/\/[^/]+\//, root);
  }
  return value;
};

export const WSS_URL = "baitech";

export const $api = axios.create({
  baseURL: BASE_URL,
  // Гостевая корзина хранится в cookie cart_token — без этого бэк её не увидит
  withCredentials: true,
});

const bearer = (token) => `Bearer ${token}`;

$api.interceptors.request.use(
  async (config) => {
    const token = getAccessToken();
    const own = config.headers.Authorization;

    // Свой заголовок (сброс пароля) не трогаем
    if (token && (!own || own === bearer(token))) {
      // С истёкшим токеном бэк молча отдаёт товары как гостю, без 401,
      // поэтому продлеваем вход до запроса, а не после ошибки
      if (needsRenewal(token) && !String(config.url).includes("api/auth/")) {
        await renewSession(token);
      }
      const current = getAccessToken();
      if (current) {
        config.headers.Authorization = bearer(current);
        config._token = current;
      } else {
        delete config.headers.Authorization;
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
    if (response.config.method !== "get") rememberServerTime(response);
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
    const token = config?._token;

    // _keepAuth: 401 здесь значит «нет прав», а не «токен протух»
    const isAuthError =
      error.response?.status === 401 &&
      token &&
      !config._keepAuth &&
      !config._isRepeat;
    if (!isAuthError) return Promise.reject(error);

    // Случайная 401 при живом токене вход не трогает
    if (getAccessToken() === token) {
      if (!(await isAccessDead(token))) return Promise.reject(error);
      await renewSession(token);
    }

    const current = getAccessToken();
    const isCartRequest = String(config.url || "").includes("/cart/");
    // Вход продлён — повторяем запрос с новым токеном. Вход закончился —
    // корзину повторяем уже как гость
    if (current === token || (!current && !isCartRequest)) {
      return Promise.reject(error);
    }
    config._isRepeat = true;
    delete config.headers.Authorization;
    return $api(config);
  },
);
