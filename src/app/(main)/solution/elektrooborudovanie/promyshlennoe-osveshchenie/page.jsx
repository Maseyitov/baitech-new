import { pageMeta } from "@/lib/seo/meta";
import IndustrialLighting from "@/components/solution/pages/IndustrialLighting";

export const metadata = pageMeta({
  path: "/solution/elektrooborudovanie/promyshlennoe-osveshchenie",
  title: "Промышленное освещение в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Обеспечиваем освещение и мониторинг для критически важных систем связи и безопасности.",
});

export default function Page() {
  return <IndustrialLighting />;
}
