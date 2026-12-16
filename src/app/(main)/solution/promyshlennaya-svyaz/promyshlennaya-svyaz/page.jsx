import { pageMeta } from "@/lib/seo/meta";
import IndustrialComm from "@/components/solution/pages/IndustrialComm";

export const metadata = pageMeta({
  path: "/solution/promyshlennaya-svyaz/promyshlennaya-svyaz",
  title: "Промышленная связь в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Системы диспетчерской и оперативно-технологической связи на базе программно-аппаратного комплекса Armtel.",
});

export default function Page() {
  return <IndustrialComm />;
}
