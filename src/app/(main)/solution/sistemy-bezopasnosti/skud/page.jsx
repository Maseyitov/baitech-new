// /solution/sistemy-bezopasnosti/skud  ←  ZIP: 09. Системы контроля и управления доступом
import AccessControl from "@/components/solution/pages/AccessControl";

export const metadata = {
  title: "СКУД — Байтех",
  description:
    "Программно-аппаратный комплекс для автоматического ограничения и регистрации входа-выхода людей и транспорта.",
  alternates: {
    canonical: "https://baitech.kg/solution/sistemy-bezopasnosti/skud",
  },
};

export default function Page() {
  return <AccessControl />;
}
