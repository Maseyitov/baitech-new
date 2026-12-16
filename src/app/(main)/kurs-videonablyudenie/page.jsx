import { pageMeta } from "@/lib/seo/meta";
import CoursesPage from "@/components/courses/CoursesPage";

export const metadata = pageMeta({
  path: "/kurs-videonablyudenie",
  title: "Курс по видеонаблюдению — Академия Байтех",
  description:
    "Специалист по видеонаблюдению — онлайн-курс от Академии Байтех. Научись монтировать системы видеонаблюдения как профи за 1 месяц.",
});

export default function Page() {
  return <CoursesPage />;
}