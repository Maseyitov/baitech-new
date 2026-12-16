import { pageMeta, pageUrl, SITE_URL } from "@/lib/seo/meta";
import { JsonLd, pageLd } from "@/lib/seo/jsonld";
import CoursesPage from "@/components/courses/CoursesPage";

const SEO = {
  path: "/kurs-videonablyudenie",
  title: "Курс по видеонаблюдению — Академия Байтех",
  description:
    "Специалист по видеонаблюдению — онлайн-курс от Академии Байтех. Научись монтировать системы видеонаблюдения как профи за 1 месяц.",
};

export const metadata = pageMeta(SEO);

const courseLd = pageLd(
  [{ name: "Курс по видеонаблюдению", path: SEO.path }],
  [
    {
      "@type": "Course",
      "@id": `${pageUrl(SEO.path)}#course`,
      name: "Специалист по видеонаблюдению",
      description: SEO.description,
      url: pageUrl(SEO.path),
      inLanguage: "ru",
      provider: {
        "@type": "EducationalOrganization",
        name: "Академия Байтех",
        url: SITE_URL,
        parentOrganization: { "@id": `${SITE_URL}/#organization` },
      },
    },
  ],
);

export default function Page() {
  return (
    <>
      <JsonLd data={courseLd} />
      <CoursesPage />
    </>
  );
}
