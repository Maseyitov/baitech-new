import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import AccessControl from "@/components/solution/pages/AccessControl";

const SEO = {
  path: "/solution/sistemy-bezopasnosti/skud",
  title: "СКУД в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Программно-аппаратный комплекс для автоматического ограничения и регистрации входа-выхода людей и транспорта.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <AccessControl />
    </>
  );
}
