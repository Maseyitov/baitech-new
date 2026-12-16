import { pageMeta } from "@/lib/seo/meta";
import AccessControl from "@/components/solution/pages/AccessControl";

export const metadata = pageMeta({
  path: "/solution/sistemy-bezopasnosti/skud",
  title: "СКУД в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Программно-аппаратный комплекс для автоматического ограничения и регистрации входа-выхода людей и транспорта.",
});

export default function Page() {
  return <AccessControl />;
}
