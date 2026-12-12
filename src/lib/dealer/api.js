import { $api } from "@/lib/api/client";

export const diller = {
  // Подать заявку (только для вошедших в аккаунт)
  createDiller: async (formData) => {
    const { data } = await $api.post("/products/dealer/", {
      full_name: formData.fullName,
      phone: formData.phone,
      email: formData.email,
    });
    return data;
  },

  // Статус заявки текущего пользователя; null — заявки ещё нет
  getApplication: async () => {
    try {
      const { data } = await $api.get("/products/dealer/");
      if (!data || (typeof data === "object" && !Object.keys(data).length))
        return null;
      return data;
    } catch (error) {
      if (error?.response?.status === 404) return null;
      throw error;
    }
  },
};

// ---------- Тип дилера: обычный / студенческий ----------
// В админке бэка у дилера есть выбор: «Обычный дилер», «Студенческий дилер»
// или пусто («Select value» — значит тип не выбран).
const STUDENT = /студен|student/i;
const REGULAR = /обычн|regular|standard|ordinary|usual|basic|default|common|simple/i;
// Просто «dealer» / «Дилер» без уточнения — это обычный дилер
const PLAIN_DEALER = /^\s*(dealer|diller|дилер)\s*$/i;
const HAS_CYRILLIC = /[а-яё]/i;
// «Select value», «---», «не выбран» — тип не задан
const EMPTY_TYPE = /^\s*$|select|выбер|выбран|^-+$|^none$|^null$/i;
const TYPE_KEYS = [
  "dealer_type_display",
  "get_dealer_type_display",
  "dealer_type",
  "type_display",
  "type",
  "dealer_kind",
  "kind",
  "dealer_category",
  "category",
  "dealer_level",
  "level",
  "tariff",
  "plan",
  "dealer_status",
  "status_display",
  "status",
];

const toText = (value) => {
  if (value == null) return "";
  if (typeof value === "object")
    return String(value.label ?? value.name ?? value.title ?? value.value ?? "");
  return String(value);
};

const dealerSource = (data) => data?.application || data?.dealer || data;

// { kind: "regular" | "student" | "other", label } или null, если тип не выбран
export const getDealerType = (data) => {
  const src = dealerSource(data);
  if (!src || typeof src !== "object") return null;
  for (const key of TYPE_KEYS) {
    const raw = toText(src[key]).trim();
    if (!raw) continue;
    if (STUDENT.test(raw)) return { kind: "student", label: raw };
    if (REGULAR.test(raw) || PLAIN_DEALER.test(raw))
      return { kind: "regular", label: raw };
    // «status» — это ещё и статус заявки (approved…), его как тип не берём
    if (/status/.test(key) || EMPTY_TYPE.test(raw)) continue;
    // Неизвестный тип показываем, только если это русская подпись,
    // а не служебный английский код
    if (
      /type|kind|category|level|tariff|plan/.test(key) &&
      raw.length < 40 &&
      HAS_CYRILLIC.test(raw)
    )
      return { kind: "other", label: raw };
  }
  return null;
};

// Состояние заявки: "approved" | "rejected" | "pending" | null (заявки нет)
export const getApplicationState = (data) => {
  const src = dealerSource(data);
  if (!src || typeof src !== "object") return null;
  if (src.is_dealer === true || src.is_approved === true) return "approved";
  let raw = String(
    src.status ?? src.state ?? src.application_status ?? "",
  ).toLowerCase();
  // В «статусе» может лежать тип дилера («Студенческий дилер») или
  // «Select value» — это не статус заявки
  if (STUDENT.test(raw) || REGULAR.test(raw) || PLAIN_DEALER.test(raw))
    return "approved";
  if (EMPTY_TYPE.test(raw)) raw = "";
  if (!raw) return src.id != null || src.code ? "pending" : null;
  if (/approv|accept|active|confirm|одобр|принят/.test(raw)) return "approved";
  if (/reject|declin|denied|cancel|отклон|отказ/.test(raw)) return "rejected";
  return "pending";
};

// Понятный текст ошибки от бэка
export const getApiErrorText = (error) => {
  const data = error?.response?.data;
  if (!data) return "";
  if (typeof data === "string") return data.length < 200 ? data : "";
  if (data.detail) return String(data.detail);
  if (data.message) return String(data.message);
  const first = Object.values(data).flat()[0];
  return typeof first === "string" ? first : "";
};
