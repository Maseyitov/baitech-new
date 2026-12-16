import { pageMeta } from "@/lib/seo/meta";
import TelephoneComm from "@/components/solution/pages/TelephoneComm";

export const metadata = pageMeta({
  path: "/solution/promyshlennaya-svyaz/telefonnaya-svyaz",
  title: "Телефонная связь в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Системы для офисной и промышленной связи: единая сеть для офисов, производства и диспетчерских центров.",
});

export default function Page() {
  return <TelephoneComm />;
}
