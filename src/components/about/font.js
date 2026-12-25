import localFont from "next/font/local";

// Manrope лежит в проекте (латиница + кириллица, толщины 200–800) — сборка не зависит от Google Fonts
export const manrope = localFont({
  src: "../../app/fonts/manrope-latin-cyrillic.woff2",
  weight: "200 800",
  variable: "--font-manrope",
  display: "swap",
});
