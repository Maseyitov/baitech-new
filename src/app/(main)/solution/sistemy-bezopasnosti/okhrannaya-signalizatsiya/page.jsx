// /solution/sistemy-bezopasnosti/okhrannaya-signalizatsiya  ←  ZIP: 08. Охранная сигнализация
import SecurityAlarm from "@/components/solution-v2/pages/SecurityAlarm";

export const metadata = {
  title: "Охранная сигнализация — Байтех",
  description:
    "Комплекс технических средств для обнаружения проникновения на охраняемый объект и передачи извещения о тревоге.",
  alternates: {
    canonical:
      "https://baitech.kg/solution/sistemy-bezopasnosti/okhrannaya-signalizatsiya",
  },
};

export default function Page() {
  return <SecurityAlarm />;
}
