import { pageMeta } from "@/lib/seo/meta";
import SolutionMain from "@/components/solution/pages/SolutionMain";

export const metadata = pageMeta({
  path: "/solution",
  title: "Решения по безопасности для дома и бизнеса в Бишкеке",
  description:
    "Комплексные решения по безопасности: видеонаблюдение, СКУД, системы контроля доступа, охранная сигнализация и техническая поддержка в Бишкеке.",
});

export default function Page() {
  return <SolutionMain />;
}
