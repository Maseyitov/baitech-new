import { pageMeta } from "@/lib/seo/meta";
import Certificates from '@/components/info/certificates/Certificates'
import { getServerJSON } from "@/lib/api/server";

export const metadata = pageMeta({
  path: "/certificates",
  title: "Сертификаты Байтех",
  description:
    "Сертификаты Байтех от производителей систем безопасности и сетевого оборудования.",
});

// Документы приходят сразу со страницей: низ страницы не прыгает при загрузке
export default async function CertificatesPage() {
  const data = await getServerJSON(
    "/banners/banners/?category=certificates_and_licenses",
  );
  return <Certificates initialData={data} />;
}
