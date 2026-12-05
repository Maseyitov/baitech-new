// /solution/elektrooborudovanie/monitoring-i-kontrol  ←  ZIP: 14. Система контроля и мониторинга
import ControlMonitoring from "@/components/solution-v2/pages/ControlMonitoring";

export const metadata = {
  title: "Мониторинг и контроль — Байтех",
  description:
    "Адресная система контроля и мониторинга Armtel для дистанционного управления, диагностики и контроля электрического оборудования.",
  alternates: {
    canonical:
      "https://baitech.kg/solution/elektrooborudovanie/monitoring-i-kontrol",
  },
};

export default function Page() {
  return <ControlMonitoring />;
}
