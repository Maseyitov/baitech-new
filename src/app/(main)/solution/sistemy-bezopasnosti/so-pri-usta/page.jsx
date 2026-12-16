import { pageMeta } from "@/lib/seo/meta";
import SoUsta from "@/components/solution/pages/SoUsta";

export const metadata = pageMeta({
  path: "/solution/sistemy-bezopasnosti/so-pri-usta",
  title: "СО при УСТА в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Комплекс технических и программных средств для оперативного информирования людей об угрозе или факте совершения террористического акта.",
});

export default function Page() {
  return <SoUsta />;
}
