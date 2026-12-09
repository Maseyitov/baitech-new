import path from "node:path";

// Свой плагин подключается по абсолютному пути: Turbopack (next dev) ищет
// относительные пути не от корня проекта, а от своей служебной папки .next
const darkTheme = path.join(process.cwd(), "postcss-dark-theme.cjs");

const config = {
  plugins: {
    "@tailwindcss/postcss": {},
    [darkTheme]: {},
  },
};

export default config;
