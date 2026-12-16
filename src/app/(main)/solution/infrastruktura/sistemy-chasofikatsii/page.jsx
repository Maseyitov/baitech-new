import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import TimeSync from "@/components/solution/pages/TimeSync";

const SEO = {
  path: "/solution/infrastruktura/sistemy-chasofikatsii",
  title: "Системы часофикации в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Внедряем точные системы часофикации для синхронизации процессов на вашем объекте",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <TimeSync />
    </>
  );
}
