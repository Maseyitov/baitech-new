import { pageMeta } from "@/lib/seo/meta";
import VideoSurveillance from "@/components/solution/pages/VideoSurveillance";

export const metadata = pageMeta({
  path: "/solution/sistemy-bezopasnosti/videonablyudenie",
  title: "Видеонаблюдение в Бишкеке — проектирование и монтаж под ключ",
  description:
    "Программно-аппаратный комплекс для контроля, записи и аналитики видео.",
});

export default function Page() {
  return <VideoSurveillance />;
}
