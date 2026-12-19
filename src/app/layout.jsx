import localFont from "next/font/local";
import "./globals.css";
import QueryProvider from "../providers/QueryProvider";
import I18nProvider from "../providers/I18nProvider";
import ToastProvider from "../providers/ToastProvider";
import WinterSnow from "../components/layout/winter-snow/WinterSnow";
import ThemeGuard from "../components/layout/theme-guard/ThemeGuard";
import { THEME_INIT_SCRIPT } from "../lib/theme/theme";

// Sora (плавающие кнопки) лежит в проекте, а не качается с Google при сборке:
// сбой Google Fonts больше не роняет билд. Файл переменный — толщины 400–800.
// У Sora нет кириллицы, поэтому запасной шрифт — обычный sans-serif без подгонки размеров.
const sora = localFont({
  src: "./fonts/sora-latin.woff2",
  variable: "--font-sora",
  weight: "400 800",
  display: "swap",
  fallback: ["sans-serif"],
  adjustFontFallback: false,
});

export const metadata = {
  metadataBase: new URL("https://baitech.kg"),
  applicationName: "Baitech",
  icons: {
    icon: [{ url: "/icon.png", type: "image/svg+xml" }],
    shortcut: ["/icon.png"],
    apple: ["/icon.png"],
  },
  title: {
    default: "Baitech.kg — камеры, видеонаблюдение и системы безопасности в Бишкеке",
    template: "%s | Baitech.kg",
  },
  description:
    "Baitech.kg — продажа камер видеонаблюдения, IP-камер, систем безопасности, СКУД и оборудования для бизнеса и дома в Бишкеке. Установка под ключ и консультация специалистов.",
  keywords: [
    "камеры видеонаблюдения Бишкек",
    "камеры Бишкек",
    "видеонаблюдение Бишкек",
    "ip камера Бишкек",
    "установка видеонаблюдения Бишкек",
    "системы безопасности Бишкек",
    "СКУД Бишкек",
    "охранная сигнализация Бишкек",
    "интернет-магазин техники Бишкек",
    "baitech",
    "baitech.kg",
  ],
  openGraph: {
    title: "Baitech.kg — камеры и видеонаблюдение в Бишкеке",
    description: "Байтех — это современный магазин и шоурум, где вы можете купить системы безопасности, видеонаблюдение, СКУД, умные замки и оборудование для бизнеса с профессиональной установкой. У нас есть всё: от готовых комплектов до сложных решений под ключ, включая кибербезопасность для бизнеса.",
    url: "https://baitech.kg",
    siteName: "Baitech",
    locale: "ru_KG",
    type: "website",
    images: [{ url: "/og-image.jpg", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Baitech.kg — камеры и видеонаблюдение в Бишкеке",
    description: "Байтех — это современный магазин и шоурум, где вы можете купить системы безопасности, видеонаблюдение, СКУД, умные замки и оборудование для бизнеса с профессиональной установкой. У нас есть всё: от готовых комплектов до сложных решений под ключ, включая кибербезопасность для бизнеса.",
    images: ["/og-image.jpg"],
  },
  robots: { index: true, follow: true },
};

// Разметка компании для Google: контакты как в футере и в настройках сайта
const SITE = "https://baitech.kg";
const siteJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": ["Store", "SecurityService"],
      "@id": `${SITE}/#organization`,
      name: "Байтех",
      alternateName: ["Baitech", "Baitech.kg", "БАЙТЕХ"],
      url: SITE,
      logo: `${SITE}/logo.png`,
      image: `${SITE}/og-image.jpg`,
      description:
        "Магазин и шоурум систем безопасности в Бишкеке: камеры видеонаблюдения, СКУД, сигнализация, сетевое оборудование, установка под ключ.",
      telephone: "+996558000222",
      email: "baitech.kg@gmail.com",
      priceRange: "$$",
      currenciesAccepted: "KGS",
      address: {
        "@type": "PostalAddress",
        streetAddress: "ул. Курманжан Датка, 399",
        addressLocality: "Бишкек",
        postalCode: "720065",
        addressCountry: "KG",
      },
      geo: { "@type": "GeoCoordinates", latitude: 42.844049, longitude: 74.636407 },
      openingHoursSpecification: [
        {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: [
            "Monday",
            "Tuesday",
            "Wednesday",
            "Thursday",
            "Friday",
            "Saturday",
            "Sunday",
          ],
          opens: "09:00",
          closes: "18:00",
        },
      ],
      areaServed: { "@type": "Country", name: "Кыргызстан" },
      sameAs: [
        "https://www.instagram.com/baitech.kg/",
        "https://2gis.kg/bishkek/firm/70000001075101217",
      ],
      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+996558000222",
          contactType: "sales",
          areaServed: "KG",
          availableLanguage: ["ru", "ky", "en"],
        },
        {
          "@type": "ContactPoint",
          telephone: "+996505406805",
          contactType: "customer support",
          name: "Академия Байтех",
          areaServed: "KG",
          availableLanguage: ["ru", "ky"],
        },
      ],
      makesOffer: [
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Установка видеонаблюдения в Бишкеке" },
        },
        {
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: "Пультовая охрана" },
        },
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE}/#website`,
      url: SITE,
      name: "Байтех",
      alternateName: "Baitech.kg",
      inLanguage: "ru",
      publisher: { "@id": `${SITE}/#organization` },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${SITE}/catalog/?query={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ru" suppressHydrationWarning>
      <body className={sora.variable}>
        {/* Тема — первым делом в <body>, а не в <head>: в <head> скрипт ждёт
            загрузки CSS, и React успевал начать гидрацию недочитанной
            страницы (ошибка #418). Здесь он всё так же срабатывает до показа
            контента, поэтому вспышки темы нет. */}
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(siteJsonLd) }}
        />
        <I18nProvider>
          <QueryProvider>
            <ToastProvider />
            {children}
          </QueryProvider>
        </I18nProvider>
        <ThemeGuard />
        <WinterSnow />
      </body>
    </html>
  );
}
