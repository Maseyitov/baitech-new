import { Cctv, CircleDot, House, RotateCw, Tv, Wifi } from "lucide-react";
import {
  Cards,
  Cta,
  Faq,
  Hero,
  Landing,
  Products,
  Rows,
} from "@/components/landing/Landing";
import {
  JsonLd,
  PHONE,
  PHONE_HREF,
  WORK,
  catalogLink,
  faqLd,
  pageLd,
  priceFrom,
  productListLd,
  som,
  waLink,
} from "@/lib/landing";
import { pageMeta } from "@/lib/seo/meta";
import { getCategoryMinPrice, getProductsByIds } from "@/lib/seo/serverData";
import heroBg from "../../../../assets/png/about/hero-bg.jpg";
import dirCctv from "../../../../assets/png/about/dir-cctv.jpg";
import partnersSub from "../../../../assets/png/about/partners-sub.jpg";
import ipcam from "../../../../assets/png/solution/p-ipcam.png";
import ptz from "../../../../assets/png/solution/p-ptz.png";
import ctaImage from "../../../../assets/png/about/values-reliability.jpg";

// Цены берём из каталога при запросе (в кэше на час), а не при сборке
export const dynamic = "force-dynamic";

const PATH = "/kamery";

export const metadata = pageMeta({
  path: PATH,
  title: "Камеры видеонаблюдения в Бишкеке — купить, цены",
  description:
    "Камеры видеонаблюдения в Бишкеке: IP, Wi-Fi, уличные, купольные и поворотные. Hikvision, Dahua, Imou. Цены, доставка по Кыргызстану и установка под ключ.",
});

// category — название раздела каталога: оттуда и ссылка, и цена «от».
// photo — id товара, чьё фото стоит на карточке (если его нет, берём image)
const KINDS = [
  {
    category: "IP видеокамеры",
    priceFrom: ["Цилиндрические IP - камеры", "Купольные IP - камеры"],
    title: "IP-камеры",
    text: "Чёткое изображение и просмотр с телефона",
    photo: 3558,
    image: ipcam,
    icon: <Cctv />,
  },
  {
    category: "Wi-Fi камеры",
    title: "Wi-Fi камеры",
    text: "Для квартиры: нужны только розетка и интернет",
    photo: 270,
    image: ipcam,
    icon: <Wifi />,
  },
  {
    category: "Аналоговые видеокамеры",
    title: "Аналоговые (HD)",
    text: "Недорогая система на несколько камер",
    photo: 3416,
    image: ipcam,
    icon: <Tv />,
  },
  {
    category: "Цилиндрические IP - камеры",
    title: "Уличные цилиндрические",
    text: "Для двора, входа, парковки и склада",
    photo: 3569,
    image: ipcam,
    icon: <House />,
  },
  {
    category: "Купольные IP - камеры",
    title: "Купольные",
    text: "Аккуратно смотрятся на потолке в офисе и магазине",
    photo: 3428,
    image: ipcam,
    icon: <CircleDot />,
  },
  {
    category: "Поворотные IP - камеры",
    title: "Поворотные",
    text: "Одна камера смотрит в разные стороны",
    photo: 3779,
    image: ptz,
    icon: <RotateCw />,
  },
];
const POPULAR = [
  3558, 3532, 270, 3781, 3428, 3505, 3549, 3569, 3525, 3407, 3557, 3416,
];
const ASK = "Здравствуйте! Помогите подобрать камеру видеонаблюдения.";

const FAQ = [
  {
    q: "Чем IP-камера отличается от аналоговой?",
    a: "IP-камера передаёт цифровое видео по сети и обычно даёт более чёткую картинку. Аналоговая стоит дешевле и подключается коаксиальным кабелем к регистратору DVR.",
  },
  {
    q: "Можно ли смотреть камеру с телефона?",
    a: "Да. Wi-Fi и IP-камеры подключаются к приложению производителя, а аналоговые камеры видны через регистратор. На объекте нужен интернет.",
  },
  {
    q: "Сколько дней хранится запись?",
    a: "Зависит от диска, числа камер и качества видео. Например, 4 камеры с потоком 2 Мбит/с при круглосуточной записи заполняют диск 1 ТБ примерно за 11 дней, потом новые записи заменяют старые. Запись только по движению хранится дольше.",
  },
  {
    q: "Какая камера нужна для улицы?",
    a: "Смотрите на защиту от пыли и воды IP66 или IP67 и на дальность ночной съёмки. Для двора и парковки обычно хватает ночной съёмки от 30 метров.",
  },
  {
    q: "Вы устанавливаете камеры?",
    a: `Да, монтаж одной камеры стоит от ${som(WORK.camera)}. Работаем по всему Кыргызстану. Отправьте видео места в WhatsApp, и менеджер бесплатно посчитает стоимость.`,
  },
  {
    q: "Какая гарантия на камеры?",
    a: "От 6 до 24 месяцев, срок зависит от производителя. На наш монтаж гарантия 6 месяцев.",
  },
];

export default async function CamerasPage() {
  const [prices, products] = await Promise.all([
    Promise.all(
      KINDS.map(async (kind) => {
        const found = (
          await Promise.all(
            (kind.priceFrom || [kind.category]).map((name) =>
              getCategoryMinPrice(name),
            ),
          )
        ).filter(Boolean);
        return found.length ? Math.min(...found) : null;
      }),
    ),
    getProductsByIds([
      ...new Set([...POPULAR, ...KINDS.map((k) => k.photo).filter(Boolean)]),
    ]),
  ]);
  const photoOf = (id) =>
    products.find((p) => p.id === id)?.existing_images[0]?.image;
  const popular = products.filter((p) => POPULAR.includes(p.id));

  return (
    <Landing crumbs={[{ label: "Камеры" }]}>
      <JsonLd
        data={pageLd(
          [{ name: "Камеры", path: PATH }],
          [
            ...(popular.length
              ? [productListLd(PATH, "Камеры видеонаблюдения", popular)]
              : []),
            faqLd(PATH, FAQ),
          ],
        )}
      />
      <Hero
        title="Камеры видеонаблюдения"
        accent="в Бишкеке"
        lead="IP, Wi-Fi и аналоговые камеры Hikvision, Dahua, Imou и других производителей для дома, офиса, склада и улицы. Доставка по Кыргызстану и установка под ключ."
        image={heroBg}
        buttons={[
          { label: "Подобрать в WhatsApp", href: waLink(ASK) },
          { label: "Каталог камер", href: catalogLink("IP видеокамеры") },
        ]}
      />
      <Cards
        eyebrow="Виды камер"
        title="Какую камеру выбрать"
        text="Указана самая низкая цена камеры в наличии."
        items={KINDS.map((kind, i) => {
          const photo = photoOf(kind.photo);
          return {
            title: kind.title,
            text: kind.text,
            image: photo || kind.image,
            fit: photo ? "white" : "dark",
            icon: kind.icon,
            price: priceFrom(prices[i]),
            href: catalogLink(kind.category),
            link: "Смотреть в каталоге",
          };
        })}
      />
      <Products
        eyebrow="Популярное"
        title="Камеры в наличии"
        items={popular}
        href={catalogLink("IP видеокамеры")}
        link="Все камеры"
      />
      <Rows
        eyebrow="Советы"
        title="Как выбрать камеру"
        rows={[
          ["Квартира, комната", "2–3 Мп"],
          ["Двор, вход, парковка", "от 4 Мп, IP67"],
          ["Магазин, касса", "4–8 Мп"],
          ["Широкий обзор", "объектив 2.8 мм"],
        ]}
        note="Не знаете, что выбрать? Отправьте видео места в WhatsApp, менеджер бесплатно подберёт камеру."
        main={{ image: dirCctv, alt: "Камеры видеонаблюдения на здании" }}
        sub={{ image: partnersSub, alt: "Камера видеонаблюдения" }}
      />
      <Faq title="Частые вопросы о камерах" items={FAQ} />
      <Cta
        title="Не знаете, какая камера нужна?"
        text="Отправьте фото или видео места. Подберём камеры и посчитаем стоимость с установкой."
        image={ctaImage}
        buttons={[
          { label: "Написать в WhatsApp", href: waLink(ASK) },
          { label: "Цены на установку", href: "/videonablyudenie/" },
          { label: PHONE, href: PHONE_HREF },
        ]}
      />
    </Landing>
  );
}
