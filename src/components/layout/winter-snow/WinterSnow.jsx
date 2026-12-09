"use client";
import dynamic from "next/dynamic";
import { useSyncExternalStore } from "react";
import { useSnowEnabled, useWinterSeason } from "@/lib/winter/winter";

// Сам снег грузится отдельным файлом и только зимой
const SnowCanvas = dynamic(() => import("./SnowCanvas"), { ssr: false });

const MOTION_QUERY = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (callback) => {
  const query = window.matchMedia(MOTION_QUERY);
  query.addEventListener("change", callback);
  return () => query.removeEventListener("change", callback);
};

export default function WinterSnow() {
  const isWinter = useWinterSeason();
  const enabled = useSnowEnabled();
  const reducedMotion = useSyncExternalStore(
    subscribeMotion,
    () => window.matchMedia(MOTION_QUERY).matches,
    () => true,
  );

  if (!isWinter || !enabled || reducedMotion) return null;
  return <SnowCanvas />;
}
