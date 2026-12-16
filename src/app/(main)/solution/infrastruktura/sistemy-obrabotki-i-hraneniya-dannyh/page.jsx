import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import DataStorage from "@/components/solution/pages/DataStorage";

const SEO = {
  path: "/solution/infrastruktura/sistemy-obrabotki-i-hraneniya-dannyh",
  title: "Системы обработки и хранения данных в Бишкеке — монтаж под ключ",
  description:
    "Создаём надёжные системы обработки и хранения данных для бесперебойного доступа к информации с промышленного и сетевого оборудования",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <DataStorage />
    </>
  );
}
