// Последний выбор пользователя в каталоге (сортировка, кол-во на странице, вид).
// Хранится в браузере, поэтому при следующем заходе всё остаётся как было.
const STORAGE_KEY = "baitech:catalog-prefs";

export const loadCatalogPrefs = () => {
  if (typeof window === "undefined") return {};
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
};

export const saveCatalogPrefs = (patch) => {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ ...loadCatalogPrefs(), ...patch }),
    );
  } catch {
    // приватный режим / хранилище переполнено — просто не запоминаем
  }
};
