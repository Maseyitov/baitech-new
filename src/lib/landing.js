// Общие данные страниц «Видеонаблюдение», «Камеры», «Hikvision» и «Dahua».
import { JsonLd, pageLd } from "@/lib/seo/jsonld";
import { SITE_URL, pageUrl } from "@/lib/seo/meta";
import { pick, toRu, tx } from "@/lib/tx";
import { categoryHref, productHref } from "@/lib/catalog/links";

export const PHONE = "+996 558 000 222";
export const PHONE_HREF = "tel:+996558000222";

const wa = (text) =>
  `https://wa.me/996558000222?text=${encodeURIComponent(text)}`;
// Сообщение в WhatsApp — на языке посетителя
export const waLink = (text) =>
  tx(...["ru", "en", "ky"].map((lang) => wa(pick(text, lang))));

export const catalogLink = categoryHref;

const money = (n) => Number(n).toLocaleString("ru-RU").replace(/\s/g, "\u00a0");

export const som = (n) => {
  const sum = money(n);
  return tx(`${sum}\u00a0сом`, `${sum}\u00a0som`, `${sum}\u00a0сом`);
};

export const priceFrom = (n) => {
  if (!n) return null;
  const { ru, en, ky } = som(n);
  return tx(`от\u00a0${ru}`, `from\u00a0${en}`, `${ky}дон`);
};

// Цены на работы от менеджера (декабрь 2026). Меняются только здесь.
export const WORK = {
  camera: 1800, // монтаж одной камеры, в помещении и на улице
  cable: 40, // прокладка кабеля, метр
  recorder: 3000, // настройка регистратора
  phone: 1500, // просмотр с телефона
};

export const installCost = (cameras) =>
  cameras * WORK.camera + WORK.recorder + WORK.phone;

const AREA = [
  { "@type": "City", name: "Бишкек" },
  { "@type": "Country", name: "Кыргызстан" },
];

export const faqLd = (path, items) => ({
  "@type": "FAQPage",
  "@id": `${pageUrl(path)}#faq`,
  mainEntity: items.map(({ q, a }) => ({
    "@type": "Question",
    name: toRu(q),
    acceptedAnswer: { "@type": "Answer", text: toRu(a) },
  })),
});

export const serviceLd = ({ path, name, description, offers = [] }) => ({
  "@type": "Service",
  "@id": `${pageUrl(path)}#service`,
  name,
  description,
  url: pageUrl(path),
  provider: { "@id": `${SITE_URL}/#organization` },
  areaServed: AREA,
  ...(offers.length
    ? {
        offers: offers.map(([title, price, unitText]) => ({
          "@type": "Offer",
          name: title,
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            minPrice: price,
            priceCurrency: "KGS",
            ...(unitText ? { unitText } : {}),
          },
        })),
      }
    : {}),
});

export const productListLd = (path, name, products) => ({
  "@type": "ItemList",
  "@id": `${pageUrl(path)}#products`,
  name,
  itemListElement: products.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: p.name,
    url: pageUrl(productHref(p)),
  })),
});

export { JsonLd, pageLd };
