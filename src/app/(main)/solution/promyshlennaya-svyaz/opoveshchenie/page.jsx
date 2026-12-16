import { pageMeta } from "@/lib/seo/meta";
import ObjectNotification from "@/components/solution/pages/ObjectNotification";

export const metadata = pageMeta({
  path: "/solution/promyshlennaya-svyaz/opoveshchenie",
  title: "Объектовое и локальное оповещение в Бишкеке — монтаж под ключ",
  description:
    "Построение отказоустойчивых комплексов связи для мониторинга, управления процессами и мгновенного оповещения персонала.",
});

export default function Page() {
  return <ObjectNotification />;
}
