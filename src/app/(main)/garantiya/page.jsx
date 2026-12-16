import { pageMeta } from "@/lib/seo/meta";
import Warranty from "@/components/info/warranty/Warranty.jsx";

export const metadata = pageMeta({
  path: "/garantiya",
  title: "Гарантия на оборудование",
  description:
    "Гарантийные обязательства Байтех: сроки и условия гарантийного обслуживания камер, систем безопасности и сетевого оборудования.",
});

export default function Page() {
  return <Warranty />;
}