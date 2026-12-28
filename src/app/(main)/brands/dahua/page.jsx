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
import heroImage from "../../../../../assets/png/about/dahua-hero.jpg";
import dirCctv from "../../../../../assets/png/about/dir-cctv.jpg";
import dirAccess from "../../../../../assets/png/about/dir-access.jpg";
import nvr from "../../../../../assets/png/solution/nvr.png";

// Цены берём из каталога при запросе (в кэше на час), а не при сборке
export const dynamic = "force-dynamic";

const PATH = "/brands/dahua";
const BRAND_ID = 12;

export const metadata = pageMeta({
  path: PATH,
  title: "Dahua в Бишкеке — камеры и регистраторы, цены",
  description:
    "Dahua в Бишкеке: IP и аналоговые камеры, недорогая ECO Series, видеорегистраторы, домофоны и контроль доступа. Цены, доставка и установка под ключ.",
});

// photo — id товара, чьё фото стоит на карточке (если его нет, берём image).
// accessories: самое дешёвое там — карта или кронштейн, такую цену не пишем
const SECTIONS = [
  {
    category: "IP Dahua",
    title: "IP-камеры",
    text: "Чёткое изображение для улицы и помещений",
    photo: 3532,
    image: dirCctv,
    icon: <Cctv />,
  },
  {
    category: "HDCVI Dahua",
    title: "Аналоговые камеры HDCVI",
    text: "Недорогая система на коаксиальном кабеле",
    photo: 3407,
    image: dirCctv,
    icon: <Tv />,
  },
  {
    category: "Сетевые видеорегистраторы Dahua",
    title: "Регистраторы NVR",
    text: "Запись с IP-камер и просмотр с телефона",
    photo: 3465,
    image: nvr,
    fit: "dark",
    icon: <HardDrive />,
  },
  {
    category: "DVR видеорегистраторы Dahua",
    title: "Регистраторы DVR",
    text: "Запись с аналоговых камер HDCVI",
    photo: 3459,
    image: nvr,
    fit: "dark",
    icon: <HardDrive />,
  },
  {
    category: "Домофоны Dahua",
    title: "Домофоны",
    text: "Мониторы, вызывные панели и комплекты",
    accessories: true,
    photo: 3097,
    image: dirAccess,
    icon: <DoorOpen />,
  },
  {
    category: "Системы доступа СКУД Dahua",
    title: "Контроль доступа",
    text: "Терминалы, считыватели и контроллеры",
    accessories: true,
    photo: 3241,
    image: dirAccess,
    icon: <KeyRound />,
  },
];
const POPULAR = [3532, 3505, 3549, 3557, 3525, 3407, 3459, 3153];
// ECO Series: шесть камер и два регистратора
const ECO = [197, 192, 3528, 196, 3527, 195, 3888, 248];
const ASK = "Здравствуйте! Помогите подобрать оборудование Dahua.";

const FAQ = [
  {
    q: "Что такое Dahua ECO Series?",
    a: "Это недорогая серия Dahua: IP-камеры 2 и 4 Мп и регистраторы на 4 и 8 каналов. Камеры питаются по одному кабелю с сетью (PoE). Подходит для дома, магазина и небольшого офиса.",
  },
  {
    q: "Что лучше: Dahua или Hikvision?",
    a: "Оба производителя подходят для дома и бизнеса. Выбирать лучше по задаче: разрешение, ночная съёмка, звук и цена конкретной модели. Напишите нам, сравним подходящие варианты.",
  },
  {
    q: "Как понять обозначения в названии камеры Dahua?",
    a: "IPC это IP-камера, HAC аналоговая HDCVI. HFW цилиндрическая, HDW купольная. 2MP это разрешение, 2.8mm фокусное расстояние (чем меньше, тем шире обзор).",
  },
  {
    q: "Подойдёт ли регистратор Dahua к камере другой марки?",
    a: "Часто да, если камера и регистратор поддерживают стандарт ONVIF. Часть функций при этом может не работать, поэтому перед покупкой пришлите нам модели, проверим.",
  },
  {
    q: "Можно ли смотреть камеры Dahua с телефона?",
    a: "Да, через приложение DMSS. При установке подключим его на вашем телефоне и покажем, как пользоваться.",
  },
  {
    q: "Какая гарантия на Dahua?",
    a: "Гарантия на оборудование от 6 до 24 месяцев, точный срок зависит от товара. На наш монтаж 6 месяцев.",
  },
  {
    q: "Вы устанавливаете оборудование Dahua?",
    a: "Да, по всему Кыргызстану. Отправьте видео места в WhatsApp, менеджер бесплатно подберёт комплект и посчитает стоимость.",
  },
];

export default async function DahuaPage() {
  const [prices, products, count] = await Promise.all([
    Promise.all(
      SECTIONS.map((s) =>
        s.accessories ? null : getCategoryMinPrice(s.category),
      ),
    ),
    getProductsByIds([
      ...new Set([
        ...ECO,
        ...POPULAR,
        ...SECTIONS.map((s) => s.photo).filter(Boolean),
      ]),
    ]),
    getBrandCount(BRAND_ID),
  ]);

  const photoOf = (id) =>
    products.find((p) => p.id === id)?.existing_images[0]?.image;
  const eco = products.filter((p) => ECO.includes(p.id));
  const popular = products.filter((p) => POPULAR.includes(p.id));

  return (
    <Landing
      crumbs={[{ label: "Производители", path: "/brands" }, { label: "Dahua" }]}
    >
      <JsonLd
        data={pageLd(
          [
            { name: "Производители", path: "/brands" },
            { name: "Dahua", path: PATH },
          ],
          [
            ...(eco.length || popular.length
              ? [productListLd(PATH, "Товары Dahua", [...eco, ...popular])]
              : []),
            faqLd(PATH, FAQ),
          ],
        )}
      />
      <Hero
        title="Dahua"
        accent="в Бишкеке"
        lead="IP и аналоговые камеры, видеорегистраторы, домофоны и контроль доступа Dahua. Доставка по Кыргызстану и установка под ключ."
        image={heroImage}
        position="right center"
        buttons={[
          { label: "Подобрать в WhatsApp", href: waLink(ASK) },
          { label: "Все товары Dahua", href: `/catalog/?brand=${BRAND_ID}` },
        ]}
      />
      <Stats
        items={[
          count
            ? {
                icon: <Package />,
                value: count,
                text: "товаров Dahua в каталоге",
              }
            : {
                icon: <Package />,
                value: "6",
                text: "разделов оборудования Dahua",
              },
          {
            icon: <CalendarDays />,
            value: "10+",
            text: "лет успешной реализации проектов",
          },
          { icon: <Users />, value: "20+", text: "специалистов в команде" },
          {
            icon: <ShieldCheck />,
            value: "6–24",
            text: "мес. гарантии на оборудование",
          },
        ]}
      />
      <Products
        eyebrow="Часто покупают"
        title="Dahua ECO Series"
        items={eco}
        href={catalogLink("IP Dahua")}
        link="Все IP-камеры Dahua"
      />
      <Cards
        eyebrow="Разделы"
        title="Оборудование Dahua"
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
        eyebrow="Ещё Dahua"
        title="Товары Dahua в наличии"
        items={popular}
        href={`/catalog/?brand=${BRAND_ID}`}
        link="Все товары Dahua"
      />
      <Faq title="Частые вопросы о Dahua" items={FAQ} />
      <Cta
        title="Подберём оборудование Dahua"
        text="Отправьте видео места или напишите, что нужно защитить. Менеджер посчитает комплект бесплатно."
        image={heroImage}
        buttons={[
          { label: "Написать в WhatsApp", href: waLink(ASK) },
          { label: PHONE, href: PHONE_HREF },
        ]}
      />
    </Landing>
  );
}
