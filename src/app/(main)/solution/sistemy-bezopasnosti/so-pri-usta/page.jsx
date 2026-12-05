// /solution/sistemy-bezopasnosti/so-pri-usta  ←  ZIP: 10. Система оповещения при угрозе совершения или совершении террористического акта (СО при УСТА)
import SoUsta from "@/components/solution-v2/pages/SoUsta";

export const metadata = {
  title: "СО при УСТА — Байтех",
  description:
    "Комплекс технических и программных средств для оперативного информирования людей об угрозе или факте совершения террористического акта.",
  alternates: {
    canonical: "https://baitech.kg/solution/sistemy-bezopasnosti/so-pri-usta",
  },
};

export default function Page() {
  return <SoUsta />;
}
