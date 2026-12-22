// Запросы к API бэкенда с сервера Next.js (generateMetadata, серверные компоненты).
// На проде сервер не может обратиться сам к себе по https://baitech.kg — запрос зависает,
// поэтому сначала идём во внутреннюю docker-сеть (INTERNAL_API_URL, по умолчанию http://web:9000),
// при ошибке — на публичный адрес. Кэш 1 час.

const PUBLIC_API = (process.env.NEXT_PUBLIC_API_URL || "https://baitech.kg").replace(/\/$/, "");
const INTERNAL_API = (process.env.INTERNAL_API_URL || "http://web:9000").replace(/\/$/, "");

async function fetchServerJSON(path, revalidate, timeout = 4000) {
  const sources = [
    [`${INTERNAL_API}${path}`, { "x-forwarded-proto": "https" }],
    [`${PUBLIC_API}${path}`, {}],
  ];
  for (const [url, headers] of sources) {
    try {
      const res = await fetch(url, {
        headers: { accept: "application/json", ...headers },
        // revalidate: 0 — без кэша fetch (когда кэшируем сами, уже урезанный ответ)
        ...(revalidate ? { next: { revalidate } } : { cache: "no-store" }),
        signal: AbortSignal.timeout(timeout),
      });
      if (res.ok) return { data: await res.json(), missing: false };
      if (res.status === 404) return { data: null, missing: true };
    } catch {}
  }
  return { data: null, missing: false };
}

export async function getServerJSON(path, { revalidate = 3600, timeout } = {}) {
  return (await fetchServerJSON(path, revalidate, timeout)).data;
}

// То же, но отличает «бэкенд ответил 404» (missing: true) от «бэкенд недоступен»
export function getServerJSONOrMissing(path, { revalidate = 3600 } = {}) {
  return fetchServerJSON(path, revalidate);
}
