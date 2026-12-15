import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  {
    // Те же файлы, что у eslint-config-next: в .cjs плагина react-hooks нет
    files: ["**/*.{js,jsx,mjs,ts,tsx,mts,cts}"],
    rules: {
      // Картинки отдаются без оптимизации Next (images.unoptimized: true в next.config),
      // поэтому <img> здесь осознанный выбор, а не ошибка.
      "@next/next/no-img-element": "off",
      // Подсказки React Compiler (он в проекте не включён). Паттерны вроде чтения
      // localStorage в useEffect нужны для гидрации без ошибок, поэтому это предупреждения.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/refs": "warn",
    },
  },
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
  ]),
]);

export default eslintConfig;
