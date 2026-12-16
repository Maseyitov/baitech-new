import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import MountingSystems from "@/components/solution/pages/MountingSystems";

const SEO = {
  path: "/solution/elektrooborudovanie/sistemy-elektropitaniya",
  title: "Монтажные системы в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Оптимизируем кабельную инфраструктуру вашего предприятия: кабельные трассы, опорные конструкции, фальшпол.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <MountingSystems />
    </>
  );
}
