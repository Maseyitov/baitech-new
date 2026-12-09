"use client";
import { useEffect } from "react";
import { guardTheme } from "@/lib/theme/theme";

// Следит, чтобы у <html> всегда была выбранная тема
export default function ThemeGuard() {
  useEffect(() => guardTheme(), []);
  return null;
}
