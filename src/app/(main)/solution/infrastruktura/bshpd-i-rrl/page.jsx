import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import WirelessBroadband from "@/components/solution/pages/WirelessBroadband";

const SEO = {
  path: "/solution/infrastruktura/bshpd-i-rrl",
  title: "Беспроводной широкополосный доступ и радиорелейная линия в Бишкеке",
  description:
    "Проектируем и реализуем высокоскоростные системы связи для удалённых объектов",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <WirelessBroadband />
    </>
  );
}
