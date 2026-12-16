import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import TelephoneComm from "@/components/solution/pages/TelephoneComm";

const SEO = {
  path: "/solution/promyshlennaya-svyaz/telefonnaya-svyaz",
  title: "Телефонная связь в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Системы для офисной и промышленной связи: единая сеть для офисов, производства и диспетчерских центров.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <TelephoneComm />
    </>
  );
}
