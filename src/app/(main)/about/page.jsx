import { pageMeta } from "@/lib/seo/meta";
import AboutCompany from '@/components/about/AboutCompany'
import React from 'react'

export const metadata = pageMeta({
  path: "/about",
  title: "О компании Байтех — системы безопасности в Бишкеке",
  description:
    "Байтех (Baitech) — магазин и шоурум систем безопасности и видеонаблюдения в Бишкеке. Установка и поддержка оборудования для дома и бизнеса.",
});

function About() {
  return (
    <>
      <AboutCompany />
    </>
  )
}

export default About
