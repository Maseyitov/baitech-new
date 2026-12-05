// /solution/sistemy-bezopasnosti/videonablyudenie  ←  ZIP: 07. Охранное и технологическое видеонаблюдение
import VideoSurveillance from "@/components/solution-v2/pages/VideoSurveillance";

export const metadata = {
  title: "Видеонаблюдение — Байтех",
  description:
    "Программно-аппаратный комплекс для контроля, записи и аналитики видео.",
  alternates: {
    canonical:
      "https://baitech.kg/solution/sistemy-bezopasnosti/videonablyudenie",
  },
};

export default function Page() {
  return <VideoSurveillance />;
}
