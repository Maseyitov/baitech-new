import FireAlarm from "@/components/solution/pages/FireAlarm";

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
