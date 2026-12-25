import {
  Building2,
  Calculator,
  CalendarDays,
  Cctv,
  House,
  ShieldCheck,
  Smartphone,
  Store,
  Users,
  Video,
  Wrench,
} from "lucide-react";
import {
  Cards,
  Cta,
  Faq,
  Hero,
  Landing,
  Rows,
  Stats,
  Steps,
} from "@/components/landing/Landing";
import {
  JsonLd,
  PHONE,
  PHONE_HREF,
  WORK,
  faqLd,
  installCost,
  pageLd,
  priceFrom,
  serviceLd,
  som,
  waLink,
} from "@/lib/landing";
import { pageMeta } from "@/lib/seo/meta";
import { getCategoryTree, getProductsByIds } from "@/lib/seo/serverData";
import heroImage from "../../../../assets/png/about/values-reliability.jpg";
import ptz from "../../../../assets/png/solution/p-ptz.png";
import ipcam from "../../../../assets/png/solution/p-ipcam.png";
import nvr from "../../../../assets/png/solution/nvr.png";
import dirCctv from "../../../../assets/png/about/dir-cctv.jpg";
import partnersSub from "../../../../assets/png/about/partners-sub.jpg";
import ctaImage from "../../../../assets/png/about/hero-bg.jpg";

// Цены берём из каталога при запросе (в кэше на час), а не при сборке
export const dynamic = "force-dynamic";

const PATH = "/videonablyudenie";
const NAME = "Установка видеонаблюдения в Бишкеке";
const DESCRIPTION =
  "Установка видеонаблюдения в Бишкеке под ключ: монтаж камеры от 1 800 сом, бесплатный расчёт по видео в WhatsApp. Для дома, квартиры, магазина и офиса.";

export const metadata = pageMeta({
  path: PATH,
  title: "Установка видеонаблюдения в Бишкеке под ключ — цены",
  description: DESCRIPTION,
});

const VIDEO_ROOT = 209;

// Примеры комплектов: id товара → количество
const KITS = [
  {
    items: { 3779: 1 },
    title: "Квартира",
    text: "Поворотная Wi-Fi камера Imou Ranger 2 на 3 Мп: просмотр с телефона",
    note: "Без карты памяти и монтажа",
    photo: 3779,
    image: ptz,
    icon: <Building2 />,
  },
  {
    items: { 3416: 4, 3497: 1 },
    title: "Частный дом",
    text: "4 камеры Hikvision DS-2CE16D0T-IR и регистратор на 4 канала",
    note: "Без жёсткого диска, кабеля и монтажа",
    photo: 3416,
    image: ipcam,
    icon: <House />,
  },
  {
    items: { 3406: 8, 3459: 1 },
    title: "Магазин или офис",
    text: "8 камер Dahua DH-HAC-B1A21P и регистратор на 8 каналов",
    note: "Без жёсткого диска, кабеля и монтажа",
    photo: 3406,
    image: nvr,
    icon: <Store />,
  },
];

const ASK = "Здравствуйте! Нужно видеонаблюдение. Отправляю видео места.";

export default async function VideoSurveillancePage() {
  const ids = [...new Set(KITS.flatMap((kit) => Object.keys(kit.items)))];
  const [products, categories] = await Promise.all([
    getProductsByIds(ids),
    getCategoryTree(),
  ]);
  const photoOf = (id) =>
    products.find((p) => p.id === id)?.existing_images[0]?.image;
  const priceOf = new Map(products.map((p) => [String(p.id), Number(p.price)]));

  // Товар закончился или бэкенд не ответил — комплект остаётся без цены
  const kitPrice = ({ items }) =>
    Object.keys(items).every((id) => priceOf.has(id))
      ? Object.entries(items).reduce((s, [id, n]) => s + priceOf.get(id) * n, 0)
      : null;
  const housePrice = kitPrice(KITS[1]);
  const houseTotal = housePrice ? housePrice + installCost(4) : null;
  const count = categories?.find((c) => c.id === VIDEO_ROOT)?.available_count;

  const faq = [
    {
      q: "Сколько стоит установить видеонаблюдение?",
      a: `Монтаж одной камеры стоит от ${som(WORK.camera)}, прокладка кабеля от ${som(WORK.cable)} за метр, настройка регистратора от ${som(WORK.recorder)}, просмотр с телефона от ${som(WORK.phone)}. Работы для дома на 4 камеры выходят от ${som(installCost(4))} без кабеля.${houseTotal ? ` Вместе с камерами и регистратором от ${som(houseTotal)}, жёсткий диск и кабель считаются отдельно.` : ""}`,
    },
    {
      q: "Нужно ли вызывать мастера, чтобы узнать цену?",
      a: "Нет. Снимите на телефон видео мест, где нужны камеры, и отправьте нам в WhatsApp. Если что-то будет непонятно, менеджер бесплатно созвонится с вами по видеосвязи. Монтажник приезжает на осмотр, только если камер много или объект сложный.",
    },
    {
      q: "Сколько времени занимает монтаж?",
      a: "Систему на 4 камеры обычно ставим за один рабочий день. Для больших объектов срок назовём вместе с расчётом.",
    },
    {
      q: "Какая гарантия на оборудование и работы?",
      a: "На оборудование от 6 до 24 месяцев, срок зависит от производителя. На монтаж 6 месяцев.",
    },
    {
      q: "Работаете ли вы в других городах?",
      a: "Да, работаем по всему Кыргызстану. Напишите нам город и количество камер, посчитаем стоимость и сроки.",
    },
    {
      q: "Можно ли смотреть камеры с телефона?",
      a: "Да. Настроим приложение на вашем телефоне и покажем, как смотреть камеры онлайн и находить нужную запись. Для просмотра на объекте нужен интернет.",
    },
  ];

  return (
    <Landing crumbs={[{ label: "Видеонаблюдение" }]}>
      <JsonLd
        data={pageLd(
          [{ name: "Видеонаблюдение", path: PATH }],
          [
            serviceLd({
              path: PATH,
              name: NAME,
              description: DESCRIPTION,
              offers: [
                ["Монтаж одной камеры", WORK.camera],
                ["Прокладка кабеля", WORK.cable, "метр"],
                ["Настройка регистратора", WORK.recorder],
                ["Настройка просмотра с телефона", WORK.phone],
              ],
            }),
            faqLd(PATH, faq),
          ],
        )}
      />
      <Hero
        title="Установка видеонаблюдения"
        accent="в Бишкеке под ключ"
        lead="Подберём камеры, проложим кабель, настроим запись и просмотр с телефона. Снимите место на видео и отправьте в WhatsApp, расчёт бесплатный."
        image={heroImage}
        shade
        buttons={[
          { label: "Отправить видео в WhatsApp", href: waLink(ASK) },
          { label: "Калькулятор", href: "/calculator/" },
        ]}
      />
      <Stats
        items={[
          { icon: <CalendarDays />, value: "10+", text: "лет успешной реализации проектов" },
          { icon: <Users />, value: "20+", text: "специалистов в команде" },
          count
            ? { icon: <Cctv />, value: count, text: "товаров для видеонаблюдения в наличии" }
            : { icon: <Cctv />, value: "1 день", text: "обычный срок монтажа 4 камер" },
          { icon: <ShieldCheck />, value: "6 мес.", text: "гарантия на монтаж" },
        ]}
      />
      <Cards
        eyebrow="Комплекты"
        title="Примеры комплектов с ценами"
        text="Камеры и регистратор по ценам нашего каталога. Состав подберём под ваш объект."
        items={KITS.map((kit) => {
          const price = kitPrice(kit);
          const photo = photoOf(kit.photo);
          return {
            title: kit.title,
            text: kit.text,
            image: photo || kit.image,
            icon: kit.icon,
            fit: photo ? "white" : "dark",
            price: price ? som(price) : null,
            note: kit.note,
            href: waLink(
              `Здравствуйте! Интересует комплект видеонаблюдения «${kit.title}»: ${kit.text}.`,
            ),
            link: "Рассчитать в WhatsApp",
          };
        })}
      />
      <Steps
        eyebrow="Как мы работаем"
        title="Четыре шага до готовой системы"
        text="Ждать мастера для расчёта не нужно: достаточно видео с телефона."
        items={[
          {
            icon: <Video />,
            title: "Видео",
            text: "Снимите места, где нужны камеры, и отправьте нам в WhatsApp. Если что-то непонятно, менеджер созвонится с вами по видеосвязи.",
          },
          {
            icon: <Calculator />,
            title: "Расчёт",
            text: "Бесплатно подбираем камеры и считаем стоимость. Если камер много, монтажник приедет на осмотр.",
          },
          {
            icon: <Wrench />,
            title: "Монтаж",
            text: "Ставим камеры и прокладываем кабель. Систему на 4 камеры обычно за один рабочий день.",
          },
          {
            icon: <Smartphone />,
            title: "Настройка",
            text: "Включаем запись, подключаем ваш телефон и показываем, как пользоваться системой.",
          },
        ]}
      />
      <Rows
        eyebrow="Стоимость"
        title="Цены на установку камер"
        rows={[
          ["Консультация и расчёт по видео", "бесплатно"],
          ["Монтаж одной камеры", priceFrom(WORK.camera)],
          ["Прокладка кабеля, 1 метр", priceFrom(WORK.cable)],
          ["Настройка регистратора", priceFrom(WORK.recorder)],
          ["Просмотр с телефона", priceFrom(WORK.phone)],
        ]}
        total={
          houseTotal
            ? {
                title: "Пример: дом, 4 камеры",
                text: "Оборудование, монтаж и настройка. Без жёсткого диска и кабеля.",
                value: priceFrom(houseTotal),
              }
            : null
        }
        note="Точная цена зависит от числа камер, длины кабеля и высоты монтажа."
        main={{ image: dirCctv, alt: "Камеры видеонаблюдения Hikvision" }}
        sub={{ image: partnersSub, alt: "Камера видеонаблюдения" }}
      />
      <Faq title="Частые вопросы об установке" items={faq} />
      <Cta
        title="Рассчитаем видеонаблюдение для вашего объекта"
        text="Отправьте короткое видео места. Подскажем, какие камеры нужны, и назовём стоимость."
        image={ctaImage}
        buttons={[
          { label: "Написать в WhatsApp", href: waLink(ASK) },
          { label: PHONE, href: PHONE_HREF },
        ]}
      />
    </Landing>
  );
}
