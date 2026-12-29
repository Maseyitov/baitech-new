export const DIRECT_URL =
  process.env.NEXT_PUBLIC_API_URL || "https://baitech.kg/";

// В браузере не на baitech.kg (Vercel, localhost) ходим в API через свой
// прокси /backend/: напрямую чужой домен не пускает CORS, а cookie гостевой
// корзины (cart_token, SameSite=Lax) браузер на другой сайт не отправляет.
export const USE_PROXY =
  typeof window !== "undefined" &&
  (process.env.NEXT_PUBLIC_USE_PROXY === "1" ||
    !/(^|\.)baitech\.kg$/i.test(window.location.hostname));

export const BASE_URL = USE_PROXY ? "/backend/" : DIRECT_URL;
