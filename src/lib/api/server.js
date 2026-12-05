// Запросы к API бэкенда с сервера Next.js (generateMetadata, серверные компоненты).
// На проде сервер не может обратиться сам к себе по https://baitech.kg — запрос зависает,
// поэтому сначала идём во внутреннюю docker-сеть (INTERNAL_API_URL, по умолчанию http://web:9000),
// при ошибке — на публичный адрес. Кэш 1 час.

const PUBLIC_API = (process.env.NEXT_PUBLIC_API_URL || "https://baitech.kg").replace(/\/$/, "");
const INTERNAL_API = (process.env.INTERNAL_API_URL || "http://web:9000").replace(/\/$/, "");

export async function getServerJSON(path, { revalidate = 3600 } = {}) {
  const sources = [
    [`${INTERNAL_API}${path}`, { "x-forwarded-proto": "https" }],
    [`${PUBLIC_API}${path}`, {}],
  ];
  for (const [url, headers] of sources) {
    try {
      const res = await fetch(url, {
        headers: { accept: "application/json", ...headers },
        next: { revalidate },
        signal: AbortSignal.timeout(4000),
      });
      if (res.ok) return await res.json();
      if (res.status === 404) return null;
    } catch {}
  }
  return null;
}
