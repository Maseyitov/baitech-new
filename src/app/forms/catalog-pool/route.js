// Лёгкий список товаров одним запросом (см. lib/products/serverPool.js).
// Адрес в /forms/, как и заявка на курс: /api/* и /products/* на сервере
// уходят на бэкенд.
import { getPoolGzip, poolLang } from "@/lib/products/serverPool";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function GET(request) {
  const lang = poolLang(new URL(request.url).searchParams.get("lang"));
  try {
    return new Response(await getPoolGzip(lang), {
      headers: {
        // Все браузеры понимают gzip, поэтому отдаём сразу сжатым
        "Content-Encoding": "gzip",
        "Content-Type": "application/json; charset=utf-8",
        "Cache-Control": "public, max-age=60",
        "X-Robots-Tag": "noindex",
      },
    });
  } catch {
    // Браузер сам соберёт список напрямую с бэкенда, как раньше
    return new Response(null, { status: 503 });
  }
}
