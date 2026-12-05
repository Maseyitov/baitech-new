import ObjectNotification from "@/components/solution/pages/ObjectNotification";

export const metadata = {
  title: "Объектовое и локальное оповещение — Байтех",
  description:
    "Построение отказоустойчивых комплексов связи для мониторинга, управления процессами и мгновенного оповещения персонала.",
  alternates: {
    canonical: "https://baitech.kg/solution/promyshlennaya-svyaz/opoveshchenie",
  },
};

export default function Page() {
  return <ObjectNotification />;
}
