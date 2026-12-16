import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import ObjectNotification from "@/components/solution/pages/ObjectNotification";

const SEO = {
  path: "/solution/promyshlennaya-svyaz/opoveshchenie",
  title: "Объектовое и локальное оповещение в Бишкеке — монтаж под ключ",
  description:
    "Построение отказоустойчивых комплексов связи для мониторинга, управления процессами и мгновенного оповещения персонала.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <ObjectNotification />
    </>
  );
}
