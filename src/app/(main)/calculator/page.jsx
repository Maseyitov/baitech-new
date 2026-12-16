import { pageMeta } from "@/lib/seo/meta";
import Calculator from '@/components/calculator/Calculator'
import React from 'react'

export const metadata = pageMeta({
  path: "/calculator",
  title: "Калькулятор видеонаблюдения — расчёт стоимости онлайн",
  description:
    "Рассчитайте стоимость системы видеонаблюдения онлайн за 1 минуту: ответьте на несколько вопросов. Установка под ключ в Бишкеке.",
});

function page() {
  return (
    <>
      <Calculator/>
    </>
  )
}

export default page
