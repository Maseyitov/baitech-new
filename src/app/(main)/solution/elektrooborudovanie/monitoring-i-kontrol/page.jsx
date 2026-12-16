import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import ControlMonitoring from "@/components/solution/pages/ControlMonitoring";

const SEO = {
  path: "/solution/elektrooborudovanie/monitoring-i-kontrol",
  title: "Мониторинг и контроль в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Адресная система контроля и мониторинга Armtel для дистанционного управления, диагностики и контроля электрического оборудования.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <ControlMonitoring />
    </>
  );
}
