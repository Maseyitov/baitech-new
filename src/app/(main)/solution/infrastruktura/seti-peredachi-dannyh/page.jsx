import { pageMeta } from "@/lib/seo/meta";
import DataNetworks from "@/components/solution/pages/DataNetworks";

export const metadata = pageMeta({
  path: "/solution/infrastruktura/seti-peredachi-dannyh",
  title: "Сети и системы передачи данных в Бишкеке — монтаж под ключ",
  description:
    "Создаём надёжные сети передачи данных для бесперебойной связи и управления предприятием",
});

export default function Page() {
  return <DataNetworks />;
}
