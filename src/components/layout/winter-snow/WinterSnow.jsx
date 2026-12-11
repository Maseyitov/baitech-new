"use client";
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import {
  useSnowEnabled,
  useSnowLevel,
  useWinterSeason,
} from "@/lib/winter/winter";

// Сам снег грузится отдельным файлом и только зимой
const SnowCanvas = dynamic(() => import("./SnowCanvas"), { ssr: false });
// Снеговик живёт на кнопках главной страницы
const Snowman = dynamic(() => import("./Snowman"), { ssr: false });
// Гринч и Олаф, которые иногда выглядывают из-за края экрана
const Peekers = dynamic(() => import("./Peekers"), { ssr: false });
// Санта пролетает, если 5 минут на сайте ничего не происходит
const Santa = dynamic(() => import("./Santa"), { ssr: false });

// В админке снега нет
const ADMIN_PATHS = [
  "/admin",
  "/add-product",
  "/edit-product",
  "/camera",
  "/courses",
  "/order-table",
  "/our-banner",
  "/productss",
  "/resalts",
  "/setting-web",
  "/stats",
  "/users-table",
];
const isAdminPath = (path = "") =>
  ADMIN_PATHS.some(
    (p) => path === p || path.startsWith(`${p}/`) || path.startsWith(`${p}-`),
  );

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (callback) => {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

export default function WinterSnow() {
  const pathname = usePathname();
  const isWinter = useWinterSeason();
  const enabled = useSnowEnabled();
  const level = useSnowLevel();
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => true,
  );

  if (!isWinter || !enabled || reducedMotion || isAdminPath(pathname))
    return null;
  return (
    <>
      <SnowCanvas level={level} />
      {pathname === "/" && <Snowman />}
      <Peekers />
      <Santa />
    </>
  );
}
