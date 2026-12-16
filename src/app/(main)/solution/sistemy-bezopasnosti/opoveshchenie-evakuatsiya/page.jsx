import { pageMeta } from "@/lib/seo/meta";
import FireAlarm from "@/components/solution/pages/FireAlarm";

export const metadata = pageMeta({
  path: "/solution/sistemy-bezopasnosti/opoveshchenie-evakuatsiya",
  title: "Пожарная сигнализация (АПС) в Бишкеке — монтаж под ключ",
  description:
    "Комплекс технических средств для обнаружения признаков пожара, оповещения, управления эвакуацией и автоматического пожаротушения.",
});

export default function Page() {
  return <FireAlarm />;
}
