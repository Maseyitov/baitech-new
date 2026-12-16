import { pageMeta } from "@/lib/seo/meta";

export const metadata = pageMeta({
  path: "/dilleram",
  title: "Дилерам — сотрудничество с Байтех",
  description:
    "Станьте дилером Байтех: дилерские цены на камеры видеонаблюдения, СКУД и системы безопасности в Бишкеке. Оставьте заявку на сотрудничество.",
});

export default function DillerLayout({ children }) {
  return children;
}
