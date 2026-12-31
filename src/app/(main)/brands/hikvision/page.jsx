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
import { tx } from "@/lib/tx";
import {
  getBrandCount,
  getCategoryMinPrice,
  getProductsByIds,
} from "@/lib/seo/serverData";
import heroImage from "../../../../../assets/png/about/bt-img-01-cameras.jpg.jpeg";
import dirCctv from "../../../../../assets/png/about/dir-cctv.jpg";
import dirAccess from "../../../../../assets/png/about/dir-access.jpg";
import nvr from "../../../../../assets/png/solution/nvr.png";
import ctaImage from "../../../../../assets/png/about/hero-bg.jpg";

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
    title: tx("IP-камеры", "IP cameras", "IP-камералар"),
    text: tx(
      "Чёткое изображение для улицы и помещений",
      "A clear picture outdoors and indoors",
      "Көчөдө жана имараттын ичинде даана сүрөт",
    ),
    photo: 3558,
    image: dirCctv,
    icon: <Cctv />,
  },
  {
    category: "TurboHD Hikvision",
    title: tx(
      "Аналоговые камеры TurboHD",
      "TurboHD analog cameras",
      "TurboHD аналогдук камералары",
    ),
    text: tx(
      "Недорогая система на коаксиальном кабеле",
      "An inexpensive system over coaxial cable",
      "Коаксиалдык кабелдеги арзан система",
    ),
    photo: 3416,
    image: dirCctv,
    icon: <Tv />,
  },
  {
    category: "Сетевые видеорегистраторы Hikvision",
    title: tx("Регистраторы NVR", "NVR recorders", "NVR регистраторлору"),
    text: tx(
      "Запись с IP-камер и просмотр с телефона",
      "Recording from IP cameras and viewing from your phone",
      "IP-камералардан жазуу жана телефондон көрүү",
    ),
    photo: 3896,
    image: nvr,
    fit: "dark",
    icon: <HardDrive />,
  },
  {
    category: "DVR видеорегистраторы Hikvision",
    title: tx("Регистраторы DVR", "DVR recorders", "DVR регистраторлору"),
    text: tx(
      "Запись с аналоговых камер TurboHD",
      "Recording from TurboHD analog cameras",
      "TurboHD аналогдук камераларынан жазуу",
    ),
    photo: 3497,
    image: nvr,
    fit: "dark",
    icon: <HardDrive />,
  },
  {
    category: "Домофоны Hikvision",
    title: tx("Домофоны", "Intercoms", "Домофондор"),
    text: tx(
      "Мониторы, вызывные панели и комплекты",
      "Monitors, door stations and kits",
      "Мониторлор, чакыруу панелдери жана топтомдор",
    ),
    accessories: true,
    image: dirAccess,
    icon: <DoorOpen />,
  },
  {
    category: "Системы доступа СКУД Hikvision",
    title: tx("Контроль доступа", "Access control", "Кирүүнү көзөмөлдөө"),
    text: tx(
      "Терминалы, считыватели и контроллеры",
      "Terminals, readers and controllers",
      "Терминалдар, окугучтар жана контроллерлор",
    ),
    accessories: true,
    photo: 3299,
    image: dirAccess,
    icon: <KeyRound />,
  },
];
const POPULAR = [3558, 3428, 3569, 3499];
const ASK = tx(
  "Здравствуйте! Помогите подобрать оборудование Hikvision.",
  "Hello! Please help me choose Hikvision equipment.",
  "Саламатсызбы! Hikvision жабдууларын тандоого жардам бериңизчи.",
);

const FAQ = [
  {
    q: tx(
      "Как понять обозначения в названии камеры?",
      "How do I read the markings in a camera name?",
      "Камеранын аталышындагы белгилерди кантип түшүнсө болот?",
    ),
    a: tx(
      "2MP это разрешение, 2.8mm фокусное расстояние (чем меньше, тем шире обзор), IR 30m дальность ночной съёмки, IP67 защита от пыли и воды.",
      "2MP is the resolution, 2.8mm is the focal length (the smaller it is, the wider the view), IR 30m is the night vision range, IP67 is dust and water protection.",
      "2MP — чечилиши, 2.8mm — фокус аралыгы (канчалык аз болсо, ошончолук кеңири көрсөтөт), IR 30m — түнкү тартуунун алыстыгы, IP67 — чаңдан жана суудан коргоо.",
    ),
  },
  {
    q: tx(
      "Подойдёт ли регистратор Hikvision к камере другой марки?",
      "Will a Hikvision recorder work with a camera of another brand?",
      "Hikvision регистратору башка маркадагы камерага туура келеби?",
    ),
    a: tx(
      "Часто да, если камера и регистратор поддерживают стандарт ONVIF. Часть функций при этом может не работать, поэтому перед покупкой пришлите нам модели, проверим.",
      "Often yes, if the camera and the recorder support the ONVIF standard. Some features may not work, so send us the models before buying and we will check.",
      "Көбүнчө ооба, эгер камера менен регистратор ONVIF стандартын колдосо. Айрым функциялар иштебей калышы мүмкүн, ошондуктан сатып алардан мурун моделдерин жөнөтүңүз, текшерип беребиз.",
    ),
  },
  {
    q: tx(
      "Можно ли смотреть камеры Hikvision с телефона?",
      "Can I watch Hikvision cameras from my phone?",
      "Hikvision камераларын телефондон көрсө болобу?",
    ),
    a: tx(
      "Да, через приложение Hik-Connect. При установке подключим его на вашем телефоне и покажем, как пользоваться.",
      "Yes, through the Hik-Connect app. During installation we will connect it on your phone and show you how to use it.",
      "Ооба, Hik-Connect тиркемеси аркылуу. Орнотуп жатканда аны телефонуңузга туташтырып, колдонууну көрсөтөбүз.",
    ),
  },
  {
    q: tx(
      "Какая гарантия на Hikvision?",
      "What is the warranty on Hikvision?",
      "Hikvision'го кандай кепилдик бар?",
    ),
    a: tx(
      "Гарантия на оборудование от 6 до 24 месяцев, точный срок зависит от товара. На наш монтаж 6 месяцев.",
      "The equipment warranty is from 6 to 24 months; the exact term depends on the product. Our installation work has 6 months.",
      "Жабдууларга кепилдик 6 айдан 24 айга чейин, так мөөнөтү товарга жараша болот. Биздин орнотууга 6 ай.",
    ),
  },
  {
    q: tx(
      "Вы устанавливаете оборудование Hikvision?",
      "Do you install Hikvision equipment?",
      "Hikvision жабдууларын орнотосуздарбы?",
    ),
    a: tx(
      "Да, по всему Кыргызстану. Отправьте видео места в WhatsApp, менеджер бесплатно подберёт комплект и посчитает стоимость.",
      "Yes, all over Kyrgyzstan. Send a video of the place on WhatsApp, and a manager will choose a kit and calculate the cost for free.",
      "Ооба, бүт Кыргызстан боюнча. Жайдын видеосун WhatsApp'ка жөнөтүңүз, менеджер топтомду акысыз тандап, баасын эсептеп берет.",
    ),
  },
];

export default async function HikvisionPage() {
  const [prices, products, count] = await Promise.all([
    Promise.all(
      SECTIONS.map((s) =>
        s.accessories ? null : getCategoryMinPrice(s.category),
      ),
    ),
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
      crumbs={[
        {
          label: tx("Производители", "Manufacturers", "Өндүрүүчүлөр"),
          path: "/brands",
        },
        { label: "Hikvision" },
      ]}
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
        accent={tx("в Бишкеке", "in Bishkek", "Бишкекте")}
        lead={tx(
          "Камеры, видеорегистраторы, домофоны и системы контроля доступа Hikvision. Доставка по Кыргызстану и установка под ключ.",
          "Hikvision cameras, video recorders, intercoms and access control systems. Delivery across Kyrgyzstan and turnkey installation.",
          "Hikvision камералары, видеорегистраторлору, домофондору жана кирүүнү көзөмөлдөө системалары. Кыргызстан боюнча жеткирүү жана толук орнотуу.",
        )}
        image={heroImage}
        position="center"
        buttons={[
          {
            label: tx(
              "Подобрать в WhatsApp",
              "Choose on WhatsApp",
              "WhatsApp'та тандоо",
            ),
            href: waLink(ASK),
          },
          {
            label: tx(
              "Все товары Hikvision",
              "All Hikvision products",
              "Hikvision'дун бардык товарлары",
            ),
            href: `/catalog/?brand=${BRAND_ID}`,
          },
        ]}
      />
      <Stats
        items={[
          count
            ? {
                icon: <Package />,
                value: count,
                text: tx(
                  "товаров Hikvision в каталоге",
                  "Hikvision products in the catalog",
                  "Hikvision товары каталогдо",
                ),
              }
            : {
                icon: <Package />,
                value: "6",
                text: tx(
                  "разделов оборудования Hikvision",
                  "Hikvision equipment sections",
                  "Hikvision жабдууларынын бөлүмү",
                ),
              },
          {
            icon: <CalendarDays />,
            value: "10+",
            text: tx(
              "лет успешной реализации проектов",
              "years of successful projects",
              "жылдан бери ийгиликтүү долбоорлор",
            ),
          },
          {
            icon: <Users />,
            value: "20+",
            text: tx(
              "специалистов в команде",
              "specialists on the team",
              "адис командада",
            ),
          },
          {
            icon: <ShieldCheck />,
            value: "6–24",
            text: tx(
              "мес. гарантии на оборудование",
              "mo. equipment warranty",
              "ай жабдууларга кепилдик",
            ),
          },
        ]}
      />
      <Cards
        eyebrow={tx("Разделы", "Sections", "Бөлүмдөр")}
        title={tx(
          "Оборудование Hikvision",
          "Hikvision equipment",
          "Hikvision жабдуулары",
        )}
        text={tx(
          "Для камер и регистраторов указана самая низкая цена в наличии.",
          "For cameras and recorders, the lowest in-stock price is shown.",
          "Камералар жана регистраторлор үчүн кампадагы эң төмөн баа көрсөтүлгөн.",
        )}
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
            link: tx(
              "Смотреть в каталоге",
              "View in catalog",
              "Каталогдон көрүү",
            ),
          };
        })}
      />
      <Products
        eyebrow={tx("Популярное", "Popular", "Популярдуу")}
        title={tx(
          "Товары Hikvision в наличии",
          "Hikvision products in stock",
          "Кампада бар Hikvision товарлары",
        )}
        items={popular}
        href={`/catalog/?brand=${BRAND_ID}`}
        link={tx(
          "Все товары Hikvision",
          "All Hikvision products",
          "Hikvision'дун бардык товарлары",
        )}
      />
      <Faq
        title={tx(
          "Частые вопросы о Hikvision",
          "Common questions about Hikvision",
          "Hikvision боюнча көп берилүүчү суроолор",
        )}
        items={FAQ}
      />
      <Cta
        title={tx(
          "Подберём оборудование Hikvision",
          "We will choose Hikvision equipment for you",
          "Hikvision жабдууларын тандап беребиз",
        )}
        text={tx(
          "Отправьте видео места или напишите, что нужно защитить. Менеджер посчитает комплект бесплатно.",
          "Send a video of the place or tell us what you need to protect. A manager will calculate a kit for free.",
          "Жайдын видеосун жөнөтүңүз же эмнени коргоо керегин жазыңыз. Менеджер топтомду акысыз эсептеп берет.",
        )}
        image={ctaImage}
        buttons={[
          {
            label: tx(
              "Написать в WhatsApp",
              "Message on WhatsApp",
              "WhatsApp'ка жазуу",
            ),
            href: waLink(ASK),
          },
          { label: PHONE, href: PHONE_HREF },
        ]}
      />
    </Landing>
  );
}
