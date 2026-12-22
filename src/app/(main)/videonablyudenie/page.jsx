import Link from 'next/link';
import { JsonLd, pageLd } from '@/lib/seo/jsonld';
import { OG_IMAGE } from '@/lib/seo/meta';
import s from '@/components/seo-landing/SeoLanding.module.css';

const CAMERAS_URL = `/catalog?category=${encodeURIComponent('Видеонаблюдение')}`;

export const metadata = {
  title: 'Видеонаблюдение в Бишкеке — камеры для дома и бизнеса',
  description: 'Купить видеонаблюдение в Бишкеке: уличные и внутренние камеры, IP-системы, установка под ключ и обслуживание для дома, офиса и бизнеса.',
  keywords: [
    'видеонаблюдение Бишкек',
    'камеры видеонаблюдения Бишкек',
    'установка видеонаблюдения Бишкек',
    'IP камера Бишкек',
    'видеонаблюдение для дома Бишкек',
  ],
  alternates: { canonical: 'https://baitech.kg/videonablyudenie/' },
  openGraph: {
    title: 'Видеонаблюдение в Бишкеке',
    description: 'Купить системы видеонаблюдения для дома, офиса и бизнеса с установкой под ключ в Бишкеке.',
    url: 'https://baitech.kg/videonablyudenie/',
    siteName: 'Baitech',
    locale: 'ru_KG',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
};

export default function VideoSurveillanceLandingPage() {
  return (
    <main className={s.page}>
      <JsonLd data={pageLd([{ name: 'Видеонаблюдение', path: '/videonablyudenie' }])} />
      <nav className={s.crumbs}>
        <Link href="/">Главная</Link>
        {' / '}
        <span>Видеонаблюдение</span>
      </nav>

      <h1 className={s.title}>
        Видеонаблюдение в Бишкеке для дома, офиса и бизнеса
      </h1>

      <p className={s.lead}>
        Установка видеонаблюдения в Бишкеке под ключ — от выбора камер до настройки записи,
        удалённого доступа и интеграции с системами безопасности. Мы помогаем подобрать решение под
        ваши задачи: домашняя безопасность, офис, склад, производство и коммерческие объекты.
      </p>

      <div className={s.actions}>
        <Link href={CAMERAS_URL} className={s.btnPrimary}>
          Смотреть камеры
        </Link>
        <Link href="/solution" className={s.btnSecondary}>
          Все решения
        </Link>
      </div>

      <section className={s.section}>
        <h2 className={s.sectionTitle}>Что включает система видеонаблюдения</h2>
        <ul className={s.list}>
          <li>IP-камеры и уличные камеры для наружного наблюдения;</li>
          <li>видеорегистраторы и хранение данных в облаке или локально;</li>
          <li>удалённый доступ через смартфон и компьютер;</li>
          <li>детекторы движения, архивация и уведомления по событиям.</li>
        </ul>
      </section>

      <section>
        <h2 className={s.sectionTitle}>Почему выбирают Baitech</h2>
        <p className={s.text}>
          Мы подбираем камеры видеонаблюдения с учётом объекта, уровня освещения, зоны покрытия и
          бюджета. Поддерживаем установку, настройку и дальнейшее обслуживание систем безопасности.
        </p>
      </section>
    </main>
  );
}
