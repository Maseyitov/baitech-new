// /solution/sistemy-bezopasnosti/opoveshchenie-evakuatsiya  ←  ZIP: 06. Пожарная сигнализация и автоматизация систем противопожарной защиты (АПС)
import FireAlarm from "@/components/solution-v2/pages/FireAlarm";

export const metadata = {
  title: "Пожарная сигнализация (АПС) — Байтех",
  description:
    "Комплекс технических средств для обнаружения признаков пожара, оповещения, управления эвакуацией и автоматического пожаротушения.",
  alternates: {
    canonical:
      "https://baitech.kg/solution/sistemy-bezopasnosti/opoveshchenie-evakuatsiya",
  },
};

export default function Page() {
  return <FireAlarm />;
}
