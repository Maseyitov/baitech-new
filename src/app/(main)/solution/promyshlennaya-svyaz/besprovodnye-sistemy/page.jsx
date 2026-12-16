import { pageMeta } from "@/lib/seo/meta";
import WirelessComm from "@/components/solution/pages/WirelessComm";

export const metadata = pageMeta({
  path: "/solution/promyshlennaya-svyaz/besprovodnye-sistemy",
  title: "Беспроводные системы связи в Бишкеке — монтаж под ключ",
  description:
    "DECT-системы для крупных промышленных комплексов, корпоративные Wi-Fi-сети, системы радиосвязи.",
});

export default function Page() {
  return <WirelessComm />;
}
