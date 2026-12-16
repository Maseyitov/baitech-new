import { pageMeta } from "@/lib/seo/meta";
import TermsOfUse from '@/components/info/terms/TermsOfUse'
import React from 'react'

export const metadata = pageMeta({
  path: "/terms",
  title: "Условия использования сайта",
  description:
    "Условия использования сайта Baitech.kg: правила работы с каталогом, заказами и покупками.",
});

function page() {
  return (
    <>
      <TermsOfUse />
    </>
  )
}

export default page

