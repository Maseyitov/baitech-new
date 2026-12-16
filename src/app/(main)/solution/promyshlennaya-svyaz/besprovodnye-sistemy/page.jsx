import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import WirelessComm from "@/components/solution/pages/WirelessComm";

const SEO = {
  path: "/solution/promyshlennaya-svyaz/besprovodnye-sistemy",
  title: "Беспроводные системы связи в Бишкеке — монтаж под ключ",
  description:
    "DECT-системы для крупных промышленных комплексов, корпоративные Wi-Fi-сети, системы радиосвязи.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <WirelessComm />
    </>
  );
}
