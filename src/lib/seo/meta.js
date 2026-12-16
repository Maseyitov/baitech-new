// Метаданные страницы для поисковиков и соцсетей: title, description,
// canonical и превью со ссылкой именно на эту страницу.
export const SITE_URL = "https://baitech.kg";
export const OG_IMAGE = { url: "/og-image.jpg", width: 1200, height: 630 };

export const pageUrl = (path = "/") => {
  const clean = `/${String(path).replace(/^\/+|\/+$/g, "")}/`.replace(/^\/\/$/, "/");
  return `${SITE_URL}${clean}`;
};

export function pageMeta({ path, title, description, image, robots, keywords }) {
  const url = pageUrl(path);
  const images = [image ? { url: image } : OG_IMAGE];
  return {
    title,
    description,
    ...(keywords ? { keywords } : {}),
    ...(robots ? { robots } : {}),
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      url,
      title,
      description,
      siteName: "Baitech",
      locale: "ru_KG",
      images,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: images.map((i) => i.url),
    },
  };
}
