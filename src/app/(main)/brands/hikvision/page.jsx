import {
  CalendarDays,
  Cctv,
  DoorOpen,
  HardDrive,
  KeyRound,
  Package,
  ShieldCheck,
  Tv,
  Users,
} from "lucide-react";
import {
  Cards,
  Cta,
  Faq,
  Hero,
  Landing,
  Products,
  Stats,
} from "@/components/landing/Landing";
import {
  JsonLd,
  PHONE,
  PHONE_HREF,
  catalogLink,
  faqLd,
  pageLd,
  priceFrom,
  productListLd,
  waLink,
} from "@/lib/landing";
import { pageMeta } from "@/lib/seo/meta";
import {
  getBrandCount,
  getCategoryMinPrice,
  getProductsByIds,
} from "@/lib/seo/serverData";
import heroImage from "../../../../../assets/png/about/bt-img-01-cameras.jpg.jpeg";
import dirCctv from "../../../../../assets/png/about/dir-cctv.jpg";
import dirAccess from "../../../../../assets/png/about/dir-access.jpg";
import nvr from "../../../../../assets/png/solution/nvr.png";
import smartcity from "../../../../../assets/png/solution/smartcity.jpg";

// Цены берём из каталога при запросе (в кэше на час), а не при сборке
export const dynamic = "force-dynamic";

const PATH = "/brands/hikvision";
const BRAND_ID = 19;

export const metadata = pageMeta({
  path: PATH,
  title: "Hikvision в Бишкеке — камеры и регистраторы, цены",
  description:
    "Hikvision в Бишкеке: IP и аналоговые камеры, видеорегистраторы, домофоны и контроль доступа. Цены, доставка по Кыргызстану и установка под ключ.",
});

// photo — id товара, чьё фото стоит на карточке (если его нет, берём image).
// accessories: самое дешёвое там — карта или кронштейн, такую цену не пишем
const SECTIONS = [
  {
    category: "IP Hikvision",
    title: "IP-камеры",
    text: "Чёткое изображение для улицы и помещений",
    photo: 3558,
    image: dirCctv,
    icon: <Cctv />,
  },
  {
    category: "TurboHD Hikvision",
    title: "Аналоговые камеры TurboHD",
    text: "Недорогая система на коаксиальном кабеле",
    photo: 3416,
    image: dirCctv,
    icon: <Tv />,
  },
  {
    category: "Сетевые видеорегистраторы Hikvision",
    title: "Регистраторы NVR",
    text: "Запись с IP-камер и просмотр с телефона",
    photo: 3896,
    image: nvr,
    fit: "dark",
    icon: <HardDrive />,
  },
  {
    category: "DVR видеорегистраторы Hikvision",
    title: "Регистраторы DVR",
    text: "Запись с аналоговых камер TurboHD",
    photo: 3497,
    image: nvr,
    fit: "dark",
    icon: <HardDrive />,
  },
  {
    category: "Домофоны Hikvision",
    title: "Домофоны",
    text: "Мониторы, вызывные панели и комплекты",
    accessories: true,
    image: dirAccess,
    icon: <DoorOpen />,
  },
  {
    category: "Системы доступа СКУД Hikvision",
    title: "Контроль доступа",
    text: "Терминалы, считыватели и контроллеры",
    accessories: true,
    photo: 3299,
    image: dirAccess,
    icon: <KeyRound />,
  },
];
const POPULAR = [3558, 3428, 3569, 3499];
const ASK = "Здравствуйте! Помогите подобрать оборудование Hikvision.";

const FAQ = [
  {
    q: "Как понять обозначения в названии камеры?",
    a: "2MP это разрешение, 2.8mm фокусное расстояние (чем меньше, тем шире обзор), IR 30m дальность ночной съёмки, IP67 защита от пыли и воды.",
  },
  {
    q: "Подойдёт ли регистратор Hikvision к камере другой марки?",
    a: "Часто да, если камера и регистратор поддерживают стандарт ONVIF. Часть функций при этом может не работать, поэтому перед покупкой пришлите нам модели, проверим.",
  },
  {
    q: "Можно ли смотреть камеры Hikvision с телефона?",
    a: "Да, через приложение Hik-Connect. При установке подключим его на вашем телефоне и покажем, как пользоваться.",
  },
  {
    q: "Какая гарантия на Hikvision?",
    a: "Гарантия на оборудование от 6 до 24 месяцев, точный срок зависит от товара. На наш монтаж 6 месяцев.",
  },
  {
    q: "Вы устанавливаете оборудование Hikvision?",
    a: "Да, по всему Кыргызстану. Отправьте видео места в WhatsApp, менеджер бесплатно подберёт комплект и посчитает стоимость.",
  },
];

export default async function HikvisionPage() {
  const [prices, products, count] = await Promise.all([
    Promise.all(SECTIONS.map((s) =>
        s.accessories ? null : getCategoryMinPrice(s.category),
      )),
    getProductsByIds([
      ...new Set([...POPULAR, ...SECTIONS.map((s) => s.photo).filter(Boolean)]),
    ]),
    getBrandCount(BRAND_ID),
  ]);

  const photoOf = (id) =>
    products.find((p) => p.id === id)?.existing_images[0]?.image;
  const popular = products.filter((p) => POPULAR.includes(p.id));

  return (
    <Landing
      crumbs={[{ label: "Производители", path: "/brands" }, { label: "Hikvision" }]}
    >
      <JsonLd
        data={pageLd(
          [
            { name: "Производители", path: "/brands" },
            { name: "Hikvision", path: PATH },
          ],
          [
            ...(popular.length
              ? [productListLd(PATH, "Товары Hikvision", popular)]
              : []),
            faqLd(PATH, FAQ),
          ],
        )}
      />
      <Hero
        title="Hikvision"
        accent="в Бишкеке"
        lead="Камеры, видеорегистраторы, домофоны и системы контроля доступа Hikvision. Доставка по Кыргызстану и установка под ключ."
        image={heroImage}
        position="center"
        buttons={[
          { label: "Подобрать в WhatsApp", href: waLink(ASK) },
          { label: "Все товары Hikvision", href: `/catalog/?brand=${BRAND_ID}` },
        ]}
      />
      <Stats
        items={[
          count
            ? { icon: <Package />, value: count, text: "товаров Hikvision в каталоге" }
            : { icon: <Package />, value: "6", text: "разделов оборудования Hikvision" },
          { icon: <CalendarDays />, value: "10+", text: "лет успешной реализации проектов" },
          { icon: <Users />, value: "20+", text: "специалистов в команде" },
          { icon: <ShieldCheck />, value: "6–24", text: "мес. гарантии на оборудование" },
        ]}
      />
      <Cards
        eyebrow="Разделы"
        title="Оборудование Hikvision"
        text="Для камер и регистраторов указана самая низкая цена в наличии."
        items={SECTIONS.map((section, i) => {
          const photo = photoOf(section.photo);
          return {
            title: section.title,
            text: section.text,
            image: photo || section.image,
            fit: photo ? "white" : section.fit,
            icon: section.icon,
            price: priceFrom(prices[i]),
            href: catalogLink(section.category),
            link: "Смотреть в каталоге",
          };
        })}
      />
      <Products
        eyebrow="Популярное"
        title="Товары Hikvision в наличии"
        items={popular}
        href={`/catalog/?brand=${BRAND_ID}`}
        link="Все товары Hikvision"
      />
      <Faq title="Частые вопросы о Hikvision" items={FAQ} />
      <Cta
        title="Подберём оборудование Hikvision"
        text="Отправьте видео места или напишите, что нужно защитить. Менеджер посчитает комплект бесплатно."
        image={smartcity}
        buttons={[
          { label: "Написать в WhatsApp", href: waLink(ASK) },
          { label: PHONE, href: PHONE_HREF },
        ]}
      />
    </Landing>
  );
}
