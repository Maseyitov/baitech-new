"use client";
import { useSyncExternalStore } from "react";

const noopSubscribe = () => () => {};

// false — пока React «оживляет» разметку с сервера, true — сразу после.
// Нужен компонентам внутри <Suspense>, которые оживают позже остальных:
// если данные уже в кэше (их успел загрузить, например, подвал), разметка
// разошлась бы с серверной, и React пересоздал бы страницу (ошибка #418).
export const useHydrated = () =>
  useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
