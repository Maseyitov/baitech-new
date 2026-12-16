import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import IndustrialLighting from "@/components/solution/pages/IndustrialLighting";

const SEO = {
  path: "/solution/elektrooborudovanie/promyshlennoe-osveshchenie",
  title: "Промышленное освещение в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Обеспечиваем освещение и мониторинг для критически важных систем связи и безопасности.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <IndustrialLighting />
    </>
  );
}
