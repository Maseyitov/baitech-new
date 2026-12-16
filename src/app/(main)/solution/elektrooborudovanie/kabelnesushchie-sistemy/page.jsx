import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import CableSystems from "@/components/solution/pages/CableSystems";

const SEO = {
  path: "/solution/elektrooborudovanie/kabelnesushchie-sistemy",
  title: "Кабеленесущие системы в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Оптимизируем кабельную инфраструктуру вашего предприятия: кабельные трассы, опорные конструкции, фальшпол.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <CableSystems />
    </>
  );
}
