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
import { tx } from "@/lib/tx";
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
    title: tx("Квартира", "Apartment", "Батир"),
    text: tx(
      "Поворотная Wi-Fi камера Imou Ranger 2 на 3 Мп: просмотр с телефона",
      "Imou Ranger 2 PTZ Wi-Fi camera, 3 MP: viewing from your phone",
      "3 Мп Imou Ranger 2 бурулма Wi-Fi камерасы: телефондон көрүү",
    ),
    note: tx(
      "Без карты памяти и монтажа",
      "Memory card and installation not included",
      "Эстутум картасы жана орнотуу кирбейт",
    ),
    photo: 3779,
    image: ptz,
    icon: <Building2 />,
  },
  {
    items: { 3416: 4, 3497: 1 },
    title: tx("Частный дом", "Private house", "Жеке үй"),
    text: tx(
      "4 камеры Hikvision DS-2CE16D0T-IR и регистратор на 4 канала",
      "4 Hikvision DS-2CE16D0T-IR cameras and a 4-channel recorder",
      "4 Hikvision DS-2CE16D0T-IR камерасы жана 4 каналдуу регистратор",
    ),
    note: tx(
      "Без жёсткого диска, кабеля и монтажа",
      "Hard drive, cable and installation not included",
      "Катуу диск, кабель жана орнотуу кирбейт",
    ),
    photo: 3416,
    image: ipcam,
    icon: <House />,
  },
  {
    items: { 3406: 8, 3459: 1 },
    title: tx("Магазин или офис", "Shop or office", "Дүкөн же кеңсе"),
    text: tx(
      "8 камер Dahua DH-HAC-B1A21P и регистратор на 8 каналов",
      "8 Dahua DH-HAC-B1A21P cameras and an 8-channel recorder",
      "8 Dahua DH-HAC-B1A21P камерасы жана 8 каналдуу регистратор",
    ),
    note: tx(
      "Без жёсткого диска, кабеля и монтажа",
      "Hard drive, cable and installation not included",
      "Катуу диск, кабель жана орнотуу кирбейт",
    ),
    photo: 3406,
    image: nvr,
    icon: <Store />,
  },
];

const ASK = tx(
  "Здравствуйте! Нужно видеонаблюдение. Отправляю видео места.",
  "Hello! I need video surveillance. I am sending a video of the place.",
  "Саламатсызбы! Видеокөзөмөл керек. Жайдын видеосун жөнөтөм.",
);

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
      q: tx(
        "Сколько стоит установить видеонаблюдение?",
        "How much does it cost to install video surveillance?",
        "Видеокөзөмөл орнотуу канча турат?",
      ),
      a: tx(
        `Монтаж одной камеры стоит от ${som(WORK.camera).ru}, прокладка кабеля от ${som(WORK.cable).ru} за метр, настройка регистратора от ${som(WORK.recorder).ru}, просмотр с телефона от ${som(WORK.phone).ru}. Работы для дома на 4 камеры выходят от ${som(installCost(4)).ru} без кабеля.${houseTotal ? ` Вместе с камерами и регистратором от ${som(houseTotal).ru}, жёсткий диск и кабель считаются отдельно.` : ""}`,
        `Installing one camera costs from ${som(WORK.camera).en}, running cable from ${som(WORK.cable).en} per meter, recorder setup from ${som(WORK.recorder).en}, viewing from your phone from ${som(WORK.phone).en}. For a house with 4 cameras, the work costs from ${som(installCost(4)).en} without cable.${houseTotal ? ` Together with the cameras and a recorder it is from ${som(houseTotal).en}; the hard drive and cable are calculated separately.` : ""}`,
        `Бир камераны орнотуу ${som(WORK.camera).ky}дон, кабель тартуу метрине ${som(WORK.cable).ky}дон, регистраторду жөндөө ${som(WORK.recorder).ky}дон, телефондон көрүү ${som(WORK.phone).ky}дон башталат. 4 камералуу үй үчүн жумуштар кабелсиз ${som(installCost(4)).ky}дон болот.${houseTotal ? ` Камералар жана регистратор менен кошо ${som(houseTotal).ky}дон, катуу диск жана кабель өзүнчө эсептелет.` : ""}`,
      ),
    },
    {
      q: tx(
        "Нужно ли вызывать мастера, чтобы узнать цену?",
        "Do I need a technician to visit to find out the price?",
        "Баасын билүү үчүн уста чакыруу керекпи?",
      ),
      a: tx(
        "Нет. Снимите на телефон видео мест, где нужны камеры, и отправьте нам в WhatsApp. Если что-то будет непонятно, менеджер бесплатно созвонится с вами по видеосвязи. Монтажник приезжает на осмотр, только если камер много или объект сложный.",
        "No. Record a video on your phone of the places where cameras are needed and send it to us on WhatsApp. If anything is unclear, a manager will make a free video call with you. A technician comes for an inspection only if there are many cameras or the site is complex.",
        "Жок. Камера керек болгон жерлерди телефонго видеого тартып, бизге WhatsApp'ка жөнөтүңүз. Түшүнүксүз нерсе болсо, менеджер сиз менен акысыз видео байланышка чыгат. Орнотуучу камера көп болсо же объект татаал болсо гана көрүүгө барат.",
      ),
    },
    {
      q: tx(
        "Сколько времени занимает монтаж?",
        "How long does installation take?",
        "Орнотуу канча убакыт алат?",
      ),
      a: tx(
        "Систему на 4 камеры обычно ставим за один рабочий день. Для больших объектов срок назовём вместе с расчётом.",
        "We usually install a 4-camera system in one working day. For large sites, we give the timing together with the estimate.",
        "4 камералуу системаны адатта бир жумуш күндө орнотобуз. Чоң объекттердин мөөнөтүн эсеп менен кошо айтабыз.",
      ),
    },
    {
      q: tx(
        "Какая гарантия на оборудование и работы?",
        "What is the warranty on equipment and work?",
        "Жабдууларга жана жумушка кандай кепилдик бар?",
      ),
      a: tx(
        "На оборудование от 6 до 24 месяцев, срок зависит от производителя. На монтаж 6 месяцев.",
        "From 6 to 24 months on equipment, depending on the manufacturer. 6 months on installation.",
        "Жабдууларга 6 айдан 24 айга чейин, мөөнөтү өндүрүүчүгө жараша болот. Орнотууга 6 ай.",
      ),
    },
    {
      q: tx(
        "Работаете ли вы в других городах?",
        "Do you work in other cities?",
        "Башка шаарларда иштейсиздерби?",
      ),
      a: tx(
        "Да, работаем по всему Кыргызстану. Напишите нам город и количество камер, посчитаем стоимость и сроки.",
        "Yes, we work all over Kyrgyzstan. Tell us your city and the number of cameras, and we will calculate the cost and timing.",
        "Ооба, бүт Кыргызстан боюнча иштейбиз. Шаарды жана камералардын санын жазыңыз, баасын жана мөөнөтүн эсептейбиз.",
      ),
    },
    {
      q: tx(
        "Можно ли смотреть камеры с телефона?",
        "Can I watch the cameras from my phone?",
        "Камераларды телефондон көрсө болобу?",
      ),
      a: tx(
        "Да. Настроим приложение на вашем телефоне и покажем, как смотреть камеры онлайн и находить нужную запись. Для просмотра на объекте нужен интернет.",
        "Yes. We will set up the app on your phone and show you how to watch the cameras online and find the recording you need. Internet is needed at the site for viewing.",
        "Ооба. Телефонуңуздагы тиркемени жөндөп, камераларды онлайн көрүүнү жана керектүү жазууну табууну көрсөтөбүз. Көрүү үчүн объектте интернет болушу керек.",
      ),
    },
  ];

  return (
    <Landing
      crumbs={[
        { label: tx("Видеонаблюдение", "Video surveillance", "Видеокөзөмөл") },
      ]}
    >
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
        title={tx(
          "Установка видеонаблюдения",
          "Video surveillance installation",
          "Видеокөзөмөл орнотуу",
        )}
        accent={tx(
          "в Бишкеке под ключ",
          "in Bishkek, turnkey",
          "Бишкекте, даяр абалга чейин",
        )}
        lead={tx(
          "Подберём камеры, проложим кабель, настроим запись и просмотр с телефона. Снимите место на видео и отправьте в WhatsApp, расчёт бесплатный.",
          "We choose the cameras, run the cable, and set up recording and viewing from your phone. Record a video of the place and send it on WhatsApp; the estimate is free.",
          "Камераларды тандайбыз, кабель тартабыз, жазууну жана телефондон көрүүнү жөндөйбүз. Жайды видеого тартып, WhatsApp'ка жөнөтүңүз, эсептөө акысыз.",
        )}
        image={heroImage}
        shade
        buttons={[
          {
            label: tx(
              "Отправить видео в WhatsApp",
              "Send a video on WhatsApp",
              "WhatsApp'ка видео жөнөтүү",
            ),
            href: waLink(ASK),
          },
          {
            label: tx("Калькулятор", "Calculator", "Калькулятор"),
            href: "/calculator/",
          },
        ]}
      />
      <Stats
        items={[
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
          count
            ? {
                icon: <Cctv />,
                value: count,
                text: tx(
                  "товаров для видеонаблюдения в наличии",
                  "video surveillance products in stock",
                  "видеокөзөмөл товары кампада бар",
                ),
              }
            : {
                icon: <Cctv />,
                value: tx("1 день", "1 day", "1 күн"),
                text: tx(
                  "обычный срок монтажа 4 камер",
                  "usual time to install 4 cameras",
                  "4 камераны орнотуунун адаттагы мөөнөтү",
                ),
              },
          {
            icon: <ShieldCheck />,
            value: tx("6 мес.", "6 mo.", "6 ай"),
            text: tx(
              "гарантия на монтаж",
              "installation warranty",
              "орнотууга кепилдик",
            ),
          },
        ]}
      />
      <Cards
        eyebrow={tx("Комплекты", "Kits", "Топтомдор")}
        title={tx(
          "Примеры комплектов с ценами",
          "Sample kits with prices",
          "Баасы менен топтомдордун мисалдары",
        )}
        text={tx(
          "Камеры и регистратор по ценам нашего каталога. Состав подберём под ваш объект.",
          "Cameras and a recorder at our catalog prices. We will match the set to your site.",
          "Камералар жана регистратор биздин каталогдун баасында. Курамын сиздин объектке ылайыктап тандайбыз.",
        )}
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
              tx(
                `Здравствуйте! Интересует комплект видеонаблюдения «${kit.title.ru}»: ${kit.text.ru}.`,
                `Hello! I am interested in the video surveillance kit “${kit.title.en}”: ${kit.text.en}.`,
                `Саламатсызбы! «${kit.title.ky}» видеокөзөмөл топтому кызыктырат: ${kit.text.ky}.`,
              ),
            ),
            link: tx(
              "Рассчитать в WhatsApp",
              "Get an estimate on WhatsApp",
              "WhatsApp'та эсептетүү",
            ),
          };
        })}
      />
      <Steps
        eyebrow={tx("Как мы работаем", "How we work", "Кантип иштейбиз")}
        title={tx(
          "Четыре шага до готовой системы",
          "Four steps to a finished system",
          "Даяр системага чейин төрт кадам",
        )}
        text={tx(
          "Ждать мастера для расчёта не нужно: достаточно видео с телефона.",
          "No need to wait for a technician to get an estimate: a phone video is enough.",
          "Эсептөө үчүн уста күтүүнүн кереги жок: телефондон тартылган видео жетиштүү.",
        )}
        items={[
          {
            icon: <Video />,
            title: tx("Видео", "Video", "Видео"),
            text: tx(
              "Снимите места, где нужны камеры, и отправьте нам в WhatsApp. Если что-то непонятно, менеджер созвонится с вами по видеосвязи.",
              "Record the places where cameras are needed and send the video to us on WhatsApp. If anything is unclear, a manager will video call you.",
              "Камера керек болгон жерлерди тартып, бизге WhatsApp'ка жөнөтүңүз. Түшүнүксүз нерсе болсо, менеджер сиз менен видео байланышка чыгат.",
            ),
          },
          {
            icon: <Calculator />,
            title: tx("Расчёт", "Estimate", "Эсептөө"),
            text: tx(
              "Бесплатно подбираем камеры и считаем стоимость. Если камер много, монтажник приедет на осмотр.",
              "We choose the cameras and calculate the cost for free. If there are many cameras, a technician will come for an inspection.",
              "Камераларды акысыз тандап, баасын эсептейбиз. Камера көп болсо, орнотуучу көрүүгө барат.",
            ),
          },
          {
            icon: <Wrench />,
            title: tx("Монтаж", "Installation", "Орнотуу"),
            text: tx(
              "Ставим камеры и прокладываем кабель. Систему на 4 камеры обычно за один рабочий день.",
              "We mount the cameras and run the cable. A 4-camera system usually takes one working day.",
              "Камераларды орнотуп, кабель тартабыз. 4 камералуу системаны адатта бир жумуш күндө.",
            ),
          },
          {
            icon: <Smartphone />,
            title: tx("Настройка", "Setup", "Жөндөө"),
            text: tx(
              "Включаем запись, подключаем ваш телефон и показываем, как пользоваться системой.",
              "We turn on recording, connect your phone and show you how to use the system.",
              "Жазууну күйгүзүп, телефонуңузду туташтырып, системаны колдонууну көрсөтөбүз.",
            ),
          },
        ]}
      />
      <Rows
        eyebrow={tx("Стоимость", "Cost", "Баасы")}
        title={tx(
          "Цены на установку камер",
          "Camera installation prices",
          "Камера орнотуу баалары",
        )}
        rows={[
          [
            tx(
              "Консультация и расчёт по видео",
              "Consultation and estimate by video",
              "Видео боюнча кеңеш жана эсептөө",
            ),
            tx("бесплатно", "free", "акысыз"),
          ],
          [
            tx(
              "Монтаж одной камеры",
              "Installing one camera",
              "Бир камераны орнотуу",
            ),
            priceFrom(WORK.camera),
          ],
          [
            tx(
              "Прокладка кабеля, 1 метр",
              "Running cable, 1 meter",
              "Кабель тартуу, 1 метр",
            ),
            priceFrom(WORK.cable),
          ],
          [
            tx(
              "Настройка регистратора",
              "Recorder setup",
              "Регистраторду жөндөө",
            ),
            priceFrom(WORK.recorder),
          ],
          [
            tx(
              "Просмотр с телефона",
              "Viewing from your phone",
              "Телефондон көрүү",
            ),
            priceFrom(WORK.phone),
          ],
        ]}
        total={
          houseTotal
            ? {
                title: tx(
                  "Пример: дом, 4 камеры",
                  "Example: a house, 4 cameras",
                  "Мисал: үй, 4 камера",
                ),
                text: tx(
                  "Оборудование, монтаж и настройка. Без жёсткого диска и кабеля.",
                  "Equipment, installation and setup. Hard drive and cable not included.",
                  "Жабдуулар, орнотуу жана жөндөө. Катуу диск жана кабель кирбейт.",
                ),
                value: priceFrom(houseTotal),
              }
            : null
        }
        note={tx(
          "Точная цена зависит от числа камер, длины кабеля и высоты монтажа.",
          "The exact price depends on the number of cameras, the cable length and the mounting height.",
          "Так баасы камералардын санына, кабелдин узундугуна жана орнотуу бийиктигине жараша болот.",
        )}
        main={{
          image: dirCctv,
          alt: tx(
            "Камеры видеонаблюдения Hikvision",
            "Hikvision surveillance cameras",
            "Hikvision видеокөзөмөл камералары",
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
          "Частые вопросы об установке",
          "Common questions about installation",
          "Орнотуу боюнча көп берилүүчү суроолор",
        )}
        items={faq}
      />
      <Cta
        title={tx(
          "Рассчитаем видеонаблюдение для вашего объекта",
          "We will calculate video surveillance for your site",
          "Сиздин объект үчүн видеокөзөмөлдү эсептеп беребиз",
        )}
        text={tx(
          "Отправьте короткое видео места. Подскажем, какие камеры нужны, и назовём стоимость.",
          "Send a short video of the place. We will tell you which cameras you need and what they cost.",
          "Жайдын кыска видеосун жөнөтүңүз. Кайсы камералар керегин жана баасын айтабыз.",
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
