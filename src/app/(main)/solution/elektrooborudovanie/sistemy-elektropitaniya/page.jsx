import { pageMeta } from "@/lib/seo/meta";
import MountingSystems from "@/components/solution/pages/MountingSystems";

export const metadata = pageMeta({
  path: "/solution/elektrooborudovanie/sistemy-elektropitaniya",
  title: "Монтажные системы в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Оптимизируем кабельную инфраструктуру вашего предприятия: кабельные трассы, опорные конструкции, фальшпол.",
});

export default function Page() {
  return <MountingSystems />;
}
