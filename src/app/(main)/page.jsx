import HomeContent from '../../components/home/HomeContent';
import { getHomeData } from '@/lib/seo/serverData';
import '../globals.css'

export const metadata = {
  title: "Камеры и видеонаблюдение в Бишкеке",
  description: "Baitech: камеры видеонаблюдения, установка под ключ, сетевое оборудование и техника в Бишкеке. Доставка по Кыргызстану.",
  alternates: { canonical: "https://baitech.kg" },
};

// Сервер отдаёт раздел «Видеонаблюдение». Если покупатель в прошлый раз смотрел
// «Комплектующие ПК», прячем серверную версию, пока браузер не покажет его раздел.
const HOME_WAIT_SCRIPT = `try{if(localStorage.getItem("lastSection")==="pcComponents"&&!/[?&]category=/.test(location.search))document.documentElement.setAttribute("data-home-wait","")}catch(e){}`;

export default async function Home({ searchParams }) {
  const params = await searchParams;
  const category = Array.isArray(params?.category) ? params.category[0] : params?.category;
  const initial = await getHomeData(category);
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: HOME_WAIT_SCRIPT }} />
      {/* Главный заголовок страницы для поисковиков и экранных дикторов.
          Визуально скрыт (sr-only), чтобы не менять дизайн главной. */}
      <h1 className="sr-only">
        Камеры видеонаблюдения и системы безопасности в Бишкеке — Байтех
      </h1>
      <HomeContent initial={initial} />
    </>
  );
}
