import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import IndustrialComm from "@/components/solution/pages/IndustrialComm";

const SEO = {
  path: "/solution/promyshlennaya-svyaz/promyshlennaya-svyaz",
  title: "Промышленная связь в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Системы диспетчерской и оперативно-технологической связи на базе программно-аппаратного комплекса Armtel.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <IndustrialComm />
    </>
  );
}
