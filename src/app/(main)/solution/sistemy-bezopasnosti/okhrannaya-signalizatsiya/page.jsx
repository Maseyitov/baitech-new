import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import SecurityAlarm from "@/components/solution/pages/SecurityAlarm";

const SEO = {
  path: "/solution/sistemy-bezopasnosti/okhrannaya-signalizatsiya",
  title: "Охранная сигнализация в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Комплекс технических средств для обнаружения проникновения на охраняемый объект и передачи извещения о тревоге.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <SecurityAlarm />
    </>
  );
}
