import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import DataNetworks from "@/components/solution/pages/DataNetworks";

const SEO = {
  path: "/solution/infrastruktura/seti-peredachi-dannyh",
  title: "Сети и системы передачи данных в Бишкеке — монтаж под ключ",
  description:
    "Создаём надёжные сети передачи данных для бесперебойной связи и управления предприятием",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <DataNetworks />
    </>
  );
}
