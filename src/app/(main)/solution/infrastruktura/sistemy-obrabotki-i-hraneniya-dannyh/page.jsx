import { pageMeta } from "@/lib/seo/meta";
import DataStorage from "@/components/solution/pages/DataStorage";

export const metadata = pageMeta({
  path: "/solution/infrastruktura/sistemy-obrabotki-i-hraneniya-dannyh",
  title: "Системы обработки и хранения данных в Бишкеке — монтаж под ключ",
  description:
    "Создаём надёжные системы обработки и хранения данных для бесперебойного доступа к информации с промышленного и сетевого оборудования",
});

export default function Page() {
  return <DataStorage />;
}
