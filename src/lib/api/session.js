// Вход покупателя: токены в localStorage и их продление
import axios from "axios";
import Cookies from "js-cookie";
import { BASE_URL } from "./baseUrl";

const TOKEN_KEYS = ["accessToken", "access_token", "accesToken", "acces_token"];
const CLOCK_KEY = "serverClockOffset";
const TIMEOUT_MS = 10000;

// Продлеваем чуть раньше срока, чтобы токен не истёк в пути
const RENEW_BEFORE_MS = 30 * 1000;
// Не вышло продлить (сбой сети) — следующая попытка не раньше чем через столько
const PAUSE_MS = 30 * 1000;
const ACCESS_CHECK_MS = 60 * 1000;

const read = (key) => {
  const value = localStorage.getItem(key);
  return value && value !== "undefined" && value !== "null" ? value : null;
};

// Единая проверка: вошёл ли пользователь (токен в localStorage)
export const getAccessToken = () => {
  if (typeof window === "undefined") return null;
  for (const key of ["adminToken", ...TOKEN_KEYS]) {
    const value = read(key);
    if (value) return value;
  }
  return null;
};

export const isLoggedIn = () => !!getAccessToken();

const getRefreshToken = () =>
  (read("adminToken") && read("adminRefreshToken")) || read("refresh_token");

const clearSession = () => {
  [
    ...TOKEN_KEYS,
    "refresh_token",
    "adminToken",
    "adminRefreshToken",
    "isAdmin",
    "userRole",
    "user",
  ].forEach((key) => localStorage.removeItem(key));
  Cookies.remove("access");
  Cookies.remove("refresh");
  window.dispatchEvent(new Event("authChange"));
};

const saveSession = ({ access, refresh }) => {
  const isAdmin = Boolean(read("adminToken"));
  if (refresh) {
    localStorage.setItem("refresh_token", refresh);
    if (isAdmin) localStorage.setItem("adminRefreshToken", refresh);
    Cookies.set("refresh", refresh, { expires: 30 });
  }
  localStorage.setItem("access_token", access);
  localStorage.setItem("accessToken", access);
  if (isAdmin) localStorage.setItem("adminToken", access);
  Cookies.set("access", access, { expires: 7 });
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

// Метка аккаунта для кэша: не меняется при продлении входа
export const getAccountKey = (token = getAccessToken()) =>
  String(getTokenPayload(token)?.user_id ?? (token || "").slice(-12));

// Часы на устройстве могут спешить или отставать — сверяем с сервером
export const rememberServerTime = (response) => {
  const serverTime = Date.parse(response.headers?.date);
  if (typeof window === "undefined" || !Number.isFinite(serverTime)) return;
  localStorage.setItem(CLOCK_KEY, String(serverTime - Date.now()));
};

let pause = null; // { token, until }

export const needsRenewal = (token) => {
  if (pause?.token === token && Date.now() < pause.until) return false;
  const exp = getTokenPayload(token)?.exp;
  if (!exp) return false;
  const now = Date.now() + (Number(localStorage.getItem(CLOCK_KEY)) || 0);
  return exp * 1000 - RENEW_BEFORE_MS < now;
};

let accessCheck = null; // { token, at, promise }

// Токен больше не действует? Спрашиваем бэк один раз на все запросы сразу.
// Сбой сети или сервера — не повод считать вход законченным
export const isAccessDead = (token) => {
  const isFresh =
    accessCheck?.token === token &&
    Date.now() - accessCheck.at < ACCESS_CHECK_MS;
  if (!isFresh) {
    const promise = axios
      .get(`${BASE_URL}api/profile/me/`, {
        headers: { Authorization: `Bearer ${token}` },
        timeout: TIMEOUT_MS,
      })
      .then(
        () => false,
        (error) => error.response?.status === 401,
      );
    accessCheck = { token, at: Date.now(), promise };
  }
  return accessCheck.promise;
};

const requestRenewal = async (token) => {
  // Пока ждали очереди, вход уже продлила другая вкладка или человек вышел
  if (getAccessToken() !== token) return;

  const refresh = getRefreshToken();
  try {
    if (refresh) {
      const response = await axios.post(
        `${BASE_URL}api/auth/refresh/`,
        { refresh },
        { timeout: TIMEOUT_MS },
      );
      rememberServerTime(response);
      // Вышли или вошли под другим аккаунтом, пока шёл запрос
      if (getAccessToken() !== token || !response.data?.access) return;
      saveSession(response.data);
      pause = {
        token: response.data.access,
        until: Date.now() + PAUSE_MS,
      };
      return;
    }
  } catch (error) {
    const isRefused = [400, 401].includes(error.response?.status);
    if (!isRefused) {
      pause = { token, until: Date.now() + PAUSE_MS };
      return;
    }
  }

  // Продлить нечем — выходим, только если и сам токен уже не действует
  const isDead = await isAccessDead(token);
  if (getAccessToken() !== token) return;
  if (isDead) clearSession();
  else pause = { token, until: Date.now() + PAUSE_MS };
};

let renewal = null;

// Старый refresh после продления не действует, поэтому продлеваем строго
// по одному: общий запрос внутри вкладки и очередь между вкладками
export const renewSession = (token) => {
  if (!renewal) {
    const run = () => requestRenewal(token);
    renewal = (
      navigator.locks ? navigator.locks.request("session-renewal", run) : run()
    ).finally(() => {
      renewal = null;
    });
  }
  return renewal;
};
