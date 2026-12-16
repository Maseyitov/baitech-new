import { pageMeta } from "@/lib/seo/meta";
import BrandsPage from '@/components/info/brands/Brands'
import React from 'react'

export const metadata = pageMeta({
  path: "/brands",
  title: "Бренды систем безопасности — Hikvision, Dahua и другие",
  description:
    "Бренды в каталоге Байтех: Hikvision, Dahua и другие производители камер видеонаблюдения, СКУД, сигнализации и сетевого оборудования в Бишкеке.",
});

function page() {
  return (
    <>
      <BrandsPage/>
    </>
  )
}

export default page
