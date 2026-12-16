import { pageMeta } from "@/lib/seo/meta";
import CableSystems from "@/components/solution/pages/CableSystems";

export const metadata = pageMeta({
  path: "/solution/elektrooborudovanie/kabelnesushchie-sistemy",
  title: "Кабеленесущие системы в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Оптимизируем кабельную инфраструктуру вашего предприятия: кабельные трассы, опорные конструкции, фальшпол.",
});

export default function Page() {
  return <CableSystems />;
}
