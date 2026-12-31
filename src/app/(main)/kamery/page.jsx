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
import { tx } from "@/lib/tx";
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
    title: tx("IP-камеры", "IP cameras", "IP-камералар"),
    text: tx(
      "Чёткое изображение и просмотр с телефона",
      "A clear picture and viewing from your phone",
      "Даана сүрөт жана телефондон көрүү",
    ),
    photo: 3558,
    image: ipcam,
    icon: <Cctv />,
  },
  {
    category: "Wi-Fi камеры",
    title: tx("Wi-Fi камеры", "Wi-Fi cameras", "Wi-Fi камералар"),
    text: tx(
      "Для квартиры: нужны только розетка и интернет",
      "For apartments: you only need an outlet and internet",
      "Батирге: розетка жана интернет гана керек",
    ),
    photo: 270,
    image: ipcam,
    icon: <Wifi />,
  },
  {
    category: "Аналоговые видеокамеры",
    title: tx("Аналоговые (HD)", "Analog (HD)", "Аналогдук (HD)"),
    text: tx(
      "Недорогая система на несколько камер",
      "An inexpensive system for several cameras",
      "Бир нече камерага арзан система",
    ),
    photo: 3416,
    image: ipcam,
    icon: <Tv />,
  },
  {
    category: "Цилиндрические IP - камеры",
    title: tx(
      "Уличные цилиндрические",
      "Outdoor bullet cameras",
      "Көчөгө цилиндр түрүндөгү",
    ),
    text: tx(
      "Для двора, входа, парковки и склада",
      "For yards, entrances, parking lots and warehouses",
      "Короого, кире беришке, унаа токтотмого жана кампага",
    ),
    photo: 3569,
    image: ipcam,
    icon: <House />,
  },
  {
    category: "Купольные IP - камеры",
    title: tx("Купольные", "Dome cameras", "Купол түрүндөгү"),
    text: tx(
      "Аккуратно смотрятся на потолке в офисе и магазине",
      "Look neat on the ceiling in offices and shops",
      "Кеңседе жана дүкөндө шыпта тыкан көрүнөт",
    ),
    photo: 3428,
    image: ipcam,
    icon: <CircleDot />,
  },
  {
    category: "Поворотные IP - камеры",
    title: tx("Поворотные", "PTZ cameras", "Бурулма"),
    text: tx(
      "Одна камера смотрит в разные стороны",
      "One camera looks in different directions",
      "Бир камера ар тарапты карайт",
    ),
    photo: 3779,
    image: ptz,
    icon: <RotateCw />,
  },
];
const POPULAR = [
  3558, 3532, 270, 3781, 3428, 3505, 3549, 3569, 3525, 3407, 3557, 3416,
];
const ASK = tx(
  "Здравствуйте! Помогите подобрать камеру видеонаблюдения.",
  "Hello! Please help me choose a surveillance camera.",
  "Саламатсызбы! Видеокөзөмөл камерасын тандоого жардам бериңизчи.",
);

const FAQ = [
  {
    q: tx(
      "Чем IP-камера отличается от аналоговой?",
      "How does an IP camera differ from an analog one?",
      "IP-камера аналогдук камерадан эмнеси менен айырмаланат?",
    ),
    a: tx(
      "IP-камера передаёт цифровое видео по сети и обычно даёт более чёткую картинку. Аналоговая стоит дешевле и подключается коаксиальным кабелем к регистратору DVR.",
      "An IP camera sends digital video over the network and usually gives a clearer picture. An analog camera costs less and connects to a DVR recorder with coaxial cable.",
      "IP-камера санариптик видеону тармак аркылуу берет жана көбүнчө даанараак көрсөтөт. Аналогдук камера арзаныраак жана DVR регистраторуна коаксиалдык кабель менен туташат.",
    ),
  },
  {
    q: tx(
      "Можно ли смотреть камеру с телефона?",
      "Can I watch the camera from my phone?",
      "Камераны телефондон көрсө болобу?",
    ),
    a: tx(
      "Да. Wi-Fi и IP-камеры подключаются к приложению производителя, а аналоговые камеры видны через регистратор. На объекте нужен интернет.",
      "Yes. Wi-Fi and IP cameras connect to the manufacturer's app, and analog cameras are viewed through the recorder. Internet is needed at the site.",
      "Ооба. Wi-Fi жана IP-камералар өндүрүүчүнүн тиркемесине туташат, ал эми аналогдук камералар регистратор аркылуу көрүнөт. Объектте интернет болушу керек.",
    ),
  },
  {
    q: tx(
      "Сколько дней хранится запись?",
      "How many days are recordings kept?",
      "Жазуу канча күн сакталат?",
    ),
    a: tx(
      "Зависит от диска, числа камер и качества видео. Например, 4 камеры с потоком 2 Мбит/с при круглосуточной записи заполняют диск 1 ТБ примерно за 11 дней, потом новые записи заменяют старые. Запись только по движению хранится дольше.",
      "It depends on the drive, the number of cameras and the video quality. For example, 4 cameras with a 2 Mbps stream recording around the clock fill a 1 TB drive in about 11 days, then new recordings replace the old ones. Motion-only recording is kept longer.",
      "Дискке, камералардын санына жана видеонун сапатына жараша болот. Мисалы, агымы 2 Мбит/с болгон 4 камера күнү-түнү жазса, 1 ТБ диск болжол менен 11 күндө толот, андан кийин жаңы жазуулар эскилерин алмаштырат. Кыймыл болгондо гана жазуу узагыраак сакталат.",
    ),
  },
  {
    q: tx(
      "Какая камера нужна для улицы?",
      "Which camera do I need for outdoors?",
      "Көчөгө кандай камера керек?",
    ),
    a: tx(
      "Смотрите на защиту от пыли и воды IP66 или IP67 и на дальность ночной съёмки. Для двора и парковки обычно хватает ночной съёмки от 30 метров.",
      "Look at the IP66 or IP67 dust and water protection and at the night vision range. For a yard or a parking lot, night vision from 30 meters is usually enough.",
      "IP66 же IP67 чаңдан жана суудан коргоосуна жана түнкү тартуунун алыстыгына караңыз. Короого жана унаа токтотмого адатта 30 метрден башталган түнкү тартуу жетет.",
    ),
  },
  {
    q: tx(
      "Вы устанавливаете камеры?",
      "Do you install cameras?",
      "Камераларды орнотосуздарбы?",
    ),
    a: tx(
      `Да, монтаж одной камеры стоит от ${som(WORK.camera).ru}. Работаем по всему Кыргызстану. Отправьте видео места в WhatsApp, и менеджер бесплатно посчитает стоимость.`,
      `Yes, installing one camera costs from ${som(WORK.camera).en}. We work all over Kyrgyzstan. Send a video of the place on WhatsApp, and a manager will calculate the cost for free.`,
      `Ооба, бир камераны орнотуу ${som(WORK.camera).ky}дон башталат. Бүт Кыргызстан боюнча иштейбиз. Жайдын видеосун WhatsApp'ка жөнөтүңүз, менеджер баасын акысыз эсептеп берет.`,
    ),
  },
  {
    q: tx(
      "Какая гарантия на камеры?",
      "What is the warranty on cameras?",
      "Камераларга кандай кепилдик бар?",
    ),
    a: tx(
      "От 6 до 24 месяцев, срок зависит от производителя. На наш монтаж гарантия 6 месяцев.",
      "From 6 to 24 months, depending on the manufacturer. Our installation work has a 6-month warranty.",
      "6 айдан 24 айга чейин, мөөнөтү өндүрүүчүгө жараша болот. Биздин орнотууга кепилдик 6 ай.",
    ),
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
    <Landing crumbs={[{ label: tx("Камеры", "Cameras", "Камералар") }]}>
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
        title={tx(
          "Камеры видеонаблюдения",
          "Surveillance cameras",
          "Видеокөзөмөл камералары",
        )}
        accent={tx("в Бишкеке", "in Bishkek", "Бишкекте")}
        lead={tx(
          "IP, Wi-Fi и аналоговые камеры Hikvision, Dahua, Imou и других производителей для дома, офиса, склада и улицы. Доставка по Кыргызстану и установка под ключ.",
          "IP, Wi-Fi and analog cameras by Hikvision, Dahua, Imou and other manufacturers for homes, offices, warehouses and outdoors. Delivery across Kyrgyzstan and turnkey installation.",
          "Үй, кеңсе, кампа жана көчө үчүн Hikvision, Dahua, Imou жана башка өндүрүүчүлөрдүн IP, Wi-Fi жана аналогдук камералары. Кыргызстан боюнча жеткирүү жана толук орнотуу.",
        )}
        image={heroBg}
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
            label: tx("Каталог камер", "Camera catalog", "Камералар каталогу"),
            href: catalogLink("IP видеокамеры"),
          },
        ]}
      />
      <Cards
        eyebrow={tx("Виды камер", "Camera types", "Камералардын түрлөрү")}
        title={tx(
          "Какую камеру выбрать",
          "Which camera to choose",
          "Кайсы камераны тандоо керек",
        )}
        text={tx(
          "Указана самая низкая цена камеры в наличии.",
          "The lowest price of a camera in stock is shown.",
          "Кампадагы камеранын эң төмөн баасы көрсөтүлгөн.",
        )}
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
          "Камеры в наличии",
          "Cameras in stock",
          "Кампада бар камералар",
        )}
        items={popular}
        href={catalogLink("IP видеокамеры")}
        link={tx("Все камеры", "All cameras", "Бардык камералар")}
      />
      <Rows
        eyebrow={tx("Советы", "Tips", "Кеңештер")}
        title={tx(
          "Как выбрать камеру",
          "How to choose a camera",
          "Камераны кантип тандоо керек",
        )}
        rows={[
          [
            tx("Квартира, комната", "Apartment, room", "Батир, бөлмө"),
            tx("2–3 Мп", "2–3 MP", "2–3 Мп"),
          ],
          [
            tx(
              "Двор, вход, парковка",
              "Yard, entrance, parking",
              "Короо, кире бериш, унаа токтотмо",
            ),
            tx("от 4 Мп, IP67", "from 4 MP, IP67", "4 Мп жана жогору, IP67"),
          ],
          [
            tx("Магазин, касса", "Shop, cash desk", "Дүкөн, касса"),
            tx("4–8 Мп", "4–8 MP", "4–8 Мп"),
          ],
          [
            tx("Широкий обзор", "Wide view", "Кеңири көрүү"),
            tx("объектив 2.8 мм", "2.8 mm lens", "2.8 мм объектив"),
          ],
        ]}
        note={tx(
          "Не знаете, что выбрать? Отправьте видео места в WhatsApp, менеджер бесплатно подберёт камеру.",
          "Not sure what to choose? Send a video of the place on WhatsApp, and a manager will choose a camera for free.",
          "Эмнени тандоону билбей жатасызбы? Жайдын видеосун WhatsApp'ка жөнөтүңүз, менеджер камераны акысыз тандап берет.",
        )}
        main={{
          image: dirCctv,
          alt: tx(
            "Камеры видеонаблюдения на здании",
            "Surveillance cameras on a building",
            "Имараттагы видеокөзөмөл камералары",
          ),
        }}
        sub={{
          image: partnersSub,
          alt: tx(
            "Камера видеонаблюдения",
            "Surveillance camera",
            "Видеокөзөмөл камерасы",
          ),
        }}
      />
      <Faq
        title={tx(
          "Частые вопросы о камерах",
          "Common questions about cameras",
          "Камералар боюнча көп берилүүчү суроолор",
        )}
        items={FAQ}
      />
      <Cta
        title={tx(
          "Не знаете, какая камера нужна?",
          "Not sure which camera you need?",
          "Кайсы камера керегин билбей жатасызбы?",
        )}
        text={tx(
          "Отправьте фото или видео места. Подберём камеры и посчитаем стоимость с установкой.",
          "Send a photo or video of the place. We will choose cameras and calculate the cost with installation.",
          "Жайдын сүрөтүн же видеосун жөнөтүңүз. Камераларды тандап, орнотуу менен кошо баасын эсептейбиз.",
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
          {
            label: tx(
              "Цены на установку",
              "Installation prices",
              "Орнотуу баалары",
            ),
            href: "/videonablyudenie/",
          },
          { label: PHONE, href: PHONE_HREF },
        ]}
      />
    </Landing>
  );
}
