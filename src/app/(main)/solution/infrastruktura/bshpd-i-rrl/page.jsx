import { pageMeta } from "@/lib/seo/meta";
import WirelessBroadband from "@/components/solution/pages/WirelessBroadband";

export const metadata = pageMeta({
  path: "/solution/infrastruktura/bshpd-i-rrl",
  title: "Беспроводной широкополосный доступ и радиорелейная линия в Бишкеке",
  description:
    "Проектируем и реализуем высокоскоростные системы связи для удалённых объектов",
});

export default function Page() {
  return <WirelessBroadband />;
}
