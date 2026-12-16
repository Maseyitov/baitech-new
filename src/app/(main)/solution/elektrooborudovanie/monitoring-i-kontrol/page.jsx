import { pageMeta } from "@/lib/seo/meta";
import ControlMonitoring from "@/components/solution/pages/ControlMonitoring";

export const metadata = pageMeta({
  path: "/solution/elektrooborudovanie/monitoring-i-kontrol",
  title: "Мониторинг и контроль в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Адресная система контроля и мониторинга Armtel для дистанционного управления, диагностики и контроля электрического оборудования.",
});

export default function Page() {
  return <ControlMonitoring />;
}
