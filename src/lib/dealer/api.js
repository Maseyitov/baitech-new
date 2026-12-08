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

// Состояние заявки: "approved" | "rejected" | "pending" | null (заявки нет)
export const getApplicationState = (data) => {
  const src = data?.application || data?.dealer || data;
  if (!src || typeof src !== "object") return null;
  if (src.is_dealer === true || src.is_approved === true) return "approved";
  const raw = String(
    src.status ?? src.state ?? src.application_status ?? "",
  ).toLowerCase();
  if (!raw) return src.id != null ? "pending" : null;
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
