import Link from 'next/link';
import { JsonLd, pageLd } from '@/lib/seo/jsonld';
import { OG_IMAGE } from '@/lib/seo/meta';
import s from '@/components/seo-landing/SeoLanding.module.css';

const CAMERAS_URL = `/catalog?category=${encodeURIComponent('Видеонаблюдение')}`;

export const metadata = {
  title: 'Купить камеры видеонаблюдения в Бишкеке',
  description: 'Купить камеры для дома, офиса и бизнеса в Бишкеке: IP-камеры, уличные камеры, внутренние модели и комплектующие для видеонаблюдения.',
  keywords: [
    'камеры видеонаблюдения Бишкек',
    'камеры Бишкек',
    'IP камера Бишкек',
    'уличная камера видеонаблюдения',
    'внутренняя камера видеонаблюдения',
  ],
  alternates: { canonical: 'https://baitech.kg/kamery/' },
  openGraph: {
    title: 'Купить камеры видеонаблюдения в Бишкеке',
    description: 'Широкий выбор камер для дома, офиса и бизнеса с установкой под ключ.',
    url: 'https://baitech.kg/kamery/',
    siteName: 'Baitech',
    locale: 'ru_KG',
    type: 'website',
    images: [OG_IMAGE],
  },
  twitter: { card: 'summary_large_image', images: [OG_IMAGE.url] },
};

export default function CamerasLandingPage() {
  return (
    <main className={s.page}>
      <JsonLd data={pageLd([{ name: 'Камеры', path: '/kamery' }])} />
      <nav className={s.crumbs}>
        <Link href="/">Главная</Link>
        {' / '}
        <span>Камеры</span>
      </nav>

      <h1 className={s.title}>
        Камеры видеонаблюдения в Бишкеке
      </h1>

      <p className={s.lead}>
        Подбор и продажа камер видеонаблюдения для дома, офиса, склада, улицы и коммерческих объектов.
        Мы предлагаем IP-камеры, уличные и внутренние модели, а также решения под ключ с установкой и настройкой.
      </p>

      <div className={s.actions}>
        <Link href={CAMERAS_URL} className={s.btnPrimary}>
          Каталог камер
        </Link>
        <Link href="/videonablyudenie" className={s.btnSecondary}>
          Видеонаблюдение
        </Link>
      </div>

      <section className={s.grid}>
        <div className={s.card}>
          <h2 className={s.cardTitle}>Уличные камеры</h2>
          <p className={s.cardText}>Для входных групп, дворов, парковок, производственных территорий.</p>
        </div>
        <div className={s.card}>
          <h2 className={s.cardTitle}>Внутренние камеры</h2>
          <p className={s.cardText}>Для офисов, магазинов, кабинетов и жилых помещений.</p>
        </div>
        <div className={s.card}>
          <h2 className={s.cardTitle}>IP-камеры</h2>
          <p className={s.cardText}>Высокое качество изображения, удалённый доступ, масштабируемость.</p>
        </div>
      </section>
    </main>
  );
}
