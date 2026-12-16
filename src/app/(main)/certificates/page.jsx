import { pageMeta } from "@/lib/seo/meta";
import Certificates from '@/components/info/certificates/Certificates'
import React from 'react'

export const metadata = pageMeta({
  path: "/certificates",
  title: "Сертификаты Байтех",
  description:
    "Сертификаты Байтех от производителей систем безопасности и сетевого оборудования.",
});

function page() {
  return (
    <>
      <Certificates />
    </>
  )
}

export default page
