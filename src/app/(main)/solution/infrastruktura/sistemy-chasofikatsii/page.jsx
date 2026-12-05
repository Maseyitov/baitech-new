import TimeSync from "@/components/solution/pages/TimeSync";

export const metadata = {
  title: "Системы часофикации — Байтех",
  description:
    "Внедряем точные системы часофикации для синхронизации процессов на вашем объекте",
  alternates: {
    canonical:
      "https://baitech.kg/solution/infrastruktura/sistemy-chasofikatsii",
  },
};

export default function Page() {
  return <TimeSync />;
}
