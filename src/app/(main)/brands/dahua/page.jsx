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
    title: tx("IP-камеры", "IP cameras", "IP-камералар"),
    text: tx(
      "Чёткое изображение для улицы и помещений",
      "A clear picture outdoors and indoors",
      "Көчөдө жана имараттын ичинде даана сүрөт",
    ),
    photo: 3532,
    image: dirCctv,
    icon: <Cctv />,
  },
  {
    category: "HDCVI Dahua",
    title: tx(
      "Аналоговые камеры HDCVI",
      "HDCVI analog cameras",
      "HDCVI аналогдук камералары",
    ),
    text: tx(
      "Недорогая система на коаксиальном кабеле",
      "An inexpensive system over coaxial cable",
      "Коаксиалдык кабелдеги арзан система",
    ),
    photo: 3407,
    image: dirCctv,
    icon: <Tv />,
  },
  {
    category: "Сетевые видеорегистраторы Dahua",
    title: tx("Регистраторы NVR", "NVR recorders", "NVR регистраторлору"),
    text: tx(
      "Запись с IP-камер и просмотр с телефона",
      "Recording from IP cameras and viewing from your phone",
      "IP-камералардан жазуу жана телефондон көрүү",
    ),
    photo: 3465,
    image: nvr,
    fit: "dark",
    icon: <HardDrive />,
  },
  {
    category: "DVR видеорегистраторы Dahua",
    title: tx("Регистраторы DVR", "DVR recorders", "DVR регистраторлору"),
    text: tx(
      "Запись с аналоговых камер HDCVI",
      "Recording from HDCVI analog cameras",
      "HDCVI аналогдук камераларынан жазуу",
    ),
    photo: 3459,
    image: nvr,
    fit: "dark",
    icon: <HardDrive />,
  },
  {
    category: "Домофоны Dahua",
    title: tx("Домофоны", "Intercoms", "Домофондор"),
    text: tx(
      "Мониторы, вызывные панели и комплекты",
      "Monitors, door stations and kits",
      "Мониторлор, чакыруу панелдери жана топтомдор",
    ),
    accessories: true,
    photo: 3097,
    image: dirAccess,
    icon: <DoorOpen />,
  },
  {
    category: "Системы доступа СКУД Dahua",
    title: tx("Контроль доступа", "Access control", "Кирүүнү көзөмөлдөө"),
    text: tx(
      "Терминалы, считыватели и контроллеры",
      "Terminals, readers and controllers",
      "Терминалдар, окугучтар жана контроллерлор",
    ),
    accessories: true,
    photo: 3241,
    image: dirAccess,
    icon: <KeyRound />,
  },
];
const POPULAR = [3532, 3505, 3549, 3557, 3525, 3407, 3459, 3153];
// ECO Series: шесть камер и два регистратора
const ECO = [197, 192, 3528, 196, 3527, 195, 3888, 248];
const ASK = tx(
  "Здравствуйте! Помогите подобрать оборудование Dahua.",
  "Hello! Please help me choose Dahua equipment.",
  "Саламатсызбы! Dahua жабдууларын тандоого жардам бериңизчи.",
);

const FAQ = [
  {
    q: tx(
      "Что такое Dahua ECO Series?",
      "What is Dahua ECO Series?",
      "Dahua ECO Series деген эмне?",
    ),
    a: tx(
      "Это недорогая серия Dahua: IP-камеры 2 и 4 Мп и регистраторы на 4 и 8 каналов. Камеры питаются по одному кабелю с сетью (PoE). Подходит для дома, магазина и небольшого офиса.",
      "It is an affordable Dahua series: 2 and 4 MP IP cameras and recorders with 4 and 8 channels. The cameras get power and network over one cable (PoE). It suits homes, shops and small offices.",
      "Бул Dahua'нын арзан сериясы: 2 жана 4 Мп IP-камералар жана 4 жана 8 каналдуу регистраторлор. Камералар кубатты да, тармакты да бир кабелден алат (PoE). Үйгө, дүкөнгө жана чакан кеңсеге ылайыктуу.",
    ),
  },
  {
    q: tx(
      "Что лучше: Dahua или Hikvision?",
      "Which is better: Dahua or Hikvision?",
      "Кайсынысы жакшы: Dahua же Hikvision?",
    ),
    a: tx(
      "Оба производителя подходят для дома и бизнеса. Выбирать лучше по задаче: разрешение, ночная съёмка, звук и цена конкретной модели. Напишите нам, сравним подходящие варианты.",
      "Both manufacturers suit homes and businesses. It is better to choose by the task: resolution, night vision, sound and the price of a specific model. Message us, and we will compare suitable options.",
      "Эки өндүрүүчү тең үйгө жана бизнеске ылайыктуу. Милдетке жараша тандаган жакшы: чечилиши, түнкү тартуусу, үнү жана моделдин баасы. Бизге жазыңыз, ылайыктуу варианттарды салыштырып беребиз.",
    ),
  },
  {
    q: tx(
      "Как понять обозначения в названии камеры Dahua?",
      "How do I read the markings in a Dahua camera name?",
      "Dahua камерасынын аталышындагы белгилерди кантип түшүнсө болот?",
    ),
    a: tx(
      "IPC это IP-камера, HAC аналоговая HDCVI. HFW цилиндрическая, HDW купольная. 2MP это разрешение, 2.8mm фокусное расстояние (чем меньше, тем шире обзор).",
      "IPC is an IP camera, HAC is an analog HDCVI one. HFW is a bullet camera, HDW is a dome. 2MP is the resolution, 2.8mm is the focal length (the smaller it is, the wider the view).",
      "IPC — IP-камера, HAC — аналогдук HDCVI. HFW — цилиндр түрүндөгү, HDW — купол түрүндөгү. 2MP — чечилиши, 2.8mm — фокус аралыгы (канчалык аз болсо, ошончолук кеңири көрсөтөт).",
    ),
  },
  {
    q: tx(
      "Подойдёт ли регистратор Dahua к камере другой марки?",
      "Will a Dahua recorder work with a camera of another brand?",
      "Dahua регистратору башка маркадагы камерага туура келеби?",
    ),
    a: tx(
      "Часто да, если камера и регистратор поддерживают стандарт ONVIF. Часть функций при этом может не работать, поэтому перед покупкой пришлите нам модели, проверим.",
      "Often yes, if the camera and the recorder support the ONVIF standard. Some features may not work, so send us the models before buying and we will check.",
      "Көбүнчө ооба, эгер камера менен регистратор ONVIF стандартын колдосо. Айрым функциялар иштебей калышы мүмкүн, ошондуктан сатып алардан мурун моделдерин жөнөтүңүз, текшерип беребиз.",
    ),
  },
  {
    q: tx(
      "Можно ли смотреть камеры Dahua с телефона?",
      "Can I watch Dahua cameras from my phone?",
      "Dahua камераларын телефондон көрсө болобу?",
    ),
    a: tx(
      "Да, через приложение DMSS. При установке подключим его на вашем телефоне и покажем, как пользоваться.",
      "Yes, through the DMSS app. During installation we will connect it on your phone and show you how to use it.",
      "Ооба, DMSS тиркемеси аркылуу. Орнотуп жатканда аны телефонуңузга туташтырып, колдонууну көрсөтөбүз.",
    ),
  },
  {
    q: tx(
      "Какая гарантия на Dahua?",
      "What is the warranty on Dahua?",
      "Dahua'га кандай кепилдик бар?",
    ),
    a: tx(
      "Гарантия на оборудование от 6 до 24 месяцев, точный срок зависит от товара. На наш монтаж 6 месяцев.",
      "The equipment warranty is from 6 to 24 months; the exact term depends on the product. Our installation work has 6 months.",
      "Жабдууларга кепилдик 6 айдан 24 айга чейин, так мөөнөтү товарга жараша болот. Биздин орнотууга 6 ай.",
    ),
  },
  {
    q: tx(
      "Вы устанавливаете оборудование Dahua?",
      "Do you install Dahua equipment?",
      "Dahua жабдууларын орнотосуздарбы?",
    ),
    a: tx(
      "Да, по всему Кыргызстану. Отправьте видео места в WhatsApp, менеджер бесплатно подберёт комплект и посчитает стоимость.",
      "Yes, all over Kyrgyzstan. Send a video of the place on WhatsApp, and a manager will choose a kit and calculate the cost for free.",
      "Ооба, бүт Кыргызстан боюнча. Жайдын видеосун WhatsApp'ка жөнөтүңүз, менеджер топтомду акысыз тандап, баасын эсептеп берет.",
    ),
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
      crumbs={[
        {
          label: tx("Производители", "Manufacturers", "Өндүрүүчүлөр"),
          path: "/brands",
        },
        { label: "Dahua" },
      ]}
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
        accent={tx("в Бишкеке", "in Bishkek", "Бишкекте")}
        lead={tx(
          "IP и аналоговые камеры, видеорегистраторы, домофоны и контроль доступа Dahua. Доставка по Кыргызстану и установка под ключ.",
          "Dahua IP and analog cameras, video recorders, intercoms and access control. Delivery across Kyrgyzstan and turnkey installation.",
          "Dahua IP жана аналогдук камералары, видеорегистраторлору, домофондору жана кирүүнү көзөмөлдөө системалары. Кыргызстан боюнча жеткирүү жана толук орнотуу.",
        )}
        image={heroImage}
        position="right center"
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
              "Все товары Dahua",
              "All Dahua products",
              "Dahua'нын бардык товарлары",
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
                  "товаров Dahua в каталоге",
                  "Dahua products in the catalog",
                  "Dahua товары каталогдо",
                ),
              }
            : {
                icon: <Package />,
                value: "6",
                text: tx(
                  "разделов оборудования Dahua",
                  "Dahua equipment sections",
                  "Dahua жабдууларынын бөлүмү",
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
      <Products
        eyebrow={tx(
          "Часто покупают",
          "Frequently bought",
          "Көп сатылып алынат",
        )}
        title="Dahua ECO Series"
        items={eco}
        href={catalogLink("IP Dahua")}
        link={tx(
          "Все IP-камеры Dahua",
          "All Dahua IP cameras",
          "Dahua'нын бардык IP-камералары",
        )}
      />
      <Cards
        eyebrow={tx("Разделы", "Sections", "Бөлүмдөр")}
        title={tx("Оборудование Dahua", "Dahua equipment", "Dahua жабдуулары")}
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
        eyebrow={tx("Ещё Dahua", "More Dahua", "Дагы Dahua")}
        title={tx(
          "Товары Dahua в наличии",
          "Dahua products in stock",
          "Кампада бар Dahua товарлары",
        )}
        items={popular}
        href={`/catalog/?brand=${BRAND_ID}`}
        link={tx(
          "Все товары Dahua",
          "All Dahua products",
          "Dahua'нын бардык товарлары",
        )}
      />
      <Faq
        title={tx(
          "Частые вопросы о Dahua",
          "Common questions about Dahua",
          "Dahua боюнча көп берилүүчү суроолор",
        )}
        items={FAQ}
      />
      <Cta
        title={tx(
          "Подберём оборудование Dahua",
          "We will choose Dahua equipment for you",
          "Dahua жабдууларын тандап беребиз",
        )}
        text={tx(
          "Отправьте видео места или напишите, что нужно защитить. Менеджер посчитает комплект бесплатно.",
          "Send a video of the place or tell us what you need to protect. A manager will calculate a kit for free.",
          "Жайдын видеосун жөнөтүңүз же эмнени коргоо керегин жазыңыз. Менеджер топтомду акысыз эсептеп берет.",
        )}
        image={heroImage}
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
