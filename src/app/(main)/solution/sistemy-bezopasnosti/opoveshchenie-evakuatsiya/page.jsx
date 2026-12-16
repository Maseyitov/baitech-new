import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import FireAlarm from "@/components/solution/pages/FireAlarm";

const SEO = {
  path: "/solution/sistemy-bezopasnosti/opoveshchenie-evakuatsiya",
  title: "Пожарная сигнализация (АПС) в Бишкеке — монтаж под ключ",
  description:
    "Комплекс технических средств для обнаружения признаков пожара, оповещения, управления эвакуацией и автоматического пожаротушения.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <FireAlarm />
    </>
  );
}
