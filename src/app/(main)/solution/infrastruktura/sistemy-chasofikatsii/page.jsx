import { pageMeta } from "@/lib/seo/meta";
import TimeSync from "@/components/solution/pages/TimeSync";

export const metadata = pageMeta({
  path: "/solution/infrastruktura/sistemy-chasofikatsii",
  title: "Системы часофикации в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Внедряем точные системы часофикации для синхронизации процессов на вашем объекте",
});

export default function Page() {
  return <TimeSync />;
}
