"use client";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import styles from "./Santa.module.scss";

// Если на сайте 5 минут ничего не происходит (мышь, касание, прокрутка, клавиши) —
// на любой странице пролетает Санта на санях с оленями. Полёт 12 секунд, кликам не мешает.
// Потом снова ждём 5 минут тишины.
const IDLE_MS = 5 * 60 * 1000;
const ACTIVITY = [
  "pointermove",
  "pointerdown",
  "keydown",
  "wheel",
  "touchstart",
  "scroll",
];

export default function Santa() {
  const canvasRef = useRef(null);

  useEffect(() => {
    let timer = 0;
    let flying = false;
    let stopFlight = null;
    let alive = true;

    const fly = async () => {
      if (flying || document.hidden || !canvasRef.current) return;
      flying = true;
      let flySanta;
      try {
        ({ flySanta } = await import("@/lib/winter/santaFlight"));
      } catch {
        flying = false;
        return;
      }
      if (!alive || !canvasRef.current) return;
      stopFlight = flySanta(canvasRef.current, () => {
        flying = false;
        stopFlight = null;
        arm();
      });
    };

    function arm() {
      clearTimeout(timer);
      if (!flying) timer = setTimeout(fly, IDLE_MS);
    }

    const onVisibility = () => {
      if (document.hidden) clearTimeout(timer);
      else arm();
    };

    // Для проверки: window.dispatchEvent(new Event("winter-santa"))
    const onForce = () => {
      clearTimeout(timer);
      fly();
    };

    ACTIVITY.forEach((e) =>
      window.addEventListener(e, arm, { passive: true, capture: true }),
    );
    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("winter-santa", onForce);
    arm();

    return () => {
      alive = false;
      clearTimeout(timer);
      stopFlight?.();
      ACTIVITY.forEach((e) =>
        window.removeEventListener(e, arm, { capture: true }),
      );
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("winter-santa", onForce);
    };
  }, []);

  return createPortal(
    <canvas ref={canvasRef} className={styles.sky} aria-hidden="true" />,
    document.body,
  );
}
