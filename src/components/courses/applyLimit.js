// Ограничения на отправку заявки Академии со стороны сайта.
// Бэкенд пока не ограничивает, поэтому держим журнал отправок в браузере.

const KEY = "academy_apply_log";
const DAY = 24 * 60 * 60 * 1000;

export const APPLY_LIMITS = {
  cooldownMs: 2 * 60 * 1000, // пауза между заявками
  perDay: 3, // не больше заявок за сутки с одного браузера
  minFillMs: 3000, // быстрее люди форму не заполняют — это бот
};

const digitsOf = (phone) => String(phone || "").replace(/\D/g, "");

function readLog() {
  try {
    const list = JSON.parse(localStorage.getItem(KEY) || "[]");
    const now = Date.now();
    return Array.isArray(list)
      ? list.filter((e) => e && typeof e.t === "number" && now - e.t < DAY)
      : [];
  } catch {
    return [];
  }
}

// Что мешает отправить прямо сейчас: null — можно отправлять
export function checkApplyLimit(phone) {
  const log = readLog();
  const now = Date.now();
  const digits = digitsOf(phone);
  if (digits && log.some((e) => e.p === digits)) return { reason: "duplicate" };
  if (log.length >= APPLY_LIMITS.perDay) return { reason: "daily" };
  const last = Math.max(0, ...log.map((e) => e.t));
  const wait = last + APPLY_LIMITS.cooldownMs - now;
  if (wait > 0) return { reason: "cooldown", minutes: Math.ceil(wait / 60000) };
  return null;
}

export function rememberApply(phone) {
  try {
    const log = readLog();
    log.push({ t: Date.now(), p: digitsOf(phone) });
    localStorage.setItem(KEY, JSON.stringify(log.slice(-10)));
  } catch {
    // Хранилище недоступно (приватный режим) — просто не запоминаем
  }
}

// Можно ли вообще отправить ещё одну заявку сегодня (для кнопки «ещё одну»)
export function canApplyAgainToday() {
  return readLog().length < APPLY_LIMITS.perDay;
}
