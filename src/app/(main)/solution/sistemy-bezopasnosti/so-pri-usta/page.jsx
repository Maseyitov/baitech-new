import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import SoUsta from "@/components/solution/pages/SoUsta";

const SEO = {
  path: "/solution/sistemy-bezopasnosti/so-pri-usta",
  title: "СО при УСТА в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Комплекс технических и программных средств для оперативного информирования людей об угрозе или факте совершения террористического акта.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <SoUsta />
    </>
  );
}
