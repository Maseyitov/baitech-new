import { pageMeta } from "@/lib/seo/meta";
import { JsonLd, solutionLd } from "@/lib/seo/jsonld";
import VideoSurveillance from "@/components/solution/pages/VideoSurveillance";

const SEO = {
  path: "/solution/sistemy-bezopasnosti/videonablyudenie",
  title: "Видеонаблюдение в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Программно-аппаратный комплекс для контроля, записи и аналитики видео.",
};

export const metadata = pageMeta(SEO);

export default function Page() {
  return (
    <>
      <JsonLd data={solutionLd(SEO)} />
      <VideoSurveillance />
    </>
  );
}
