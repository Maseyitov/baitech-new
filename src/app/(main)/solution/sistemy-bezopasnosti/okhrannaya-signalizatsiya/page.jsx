import { pageMeta } from "@/lib/seo/meta";
import SecurityAlarm from "@/components/solution/pages/SecurityAlarm";

export const metadata = pageMeta({
  path: "/solution/sistemy-bezopasnosti/okhrannaya-signalizatsiya",
  title: "Охранная сигнализация в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Комплекс технических средств для обнаружения проникновения на охраняемый объект и передачи извещения о тревоге.",
});

export default function Page() {
  return <SecurityAlarm />;
}
