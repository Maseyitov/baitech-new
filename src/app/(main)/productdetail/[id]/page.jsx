import ProductDetail from "@/components/product/ProductDetail";
import { notFound, permanentRedirect } from "next/navigation";
import { productHref } from "@/lib/catalog/links";
import { getServerJSONOrMissing } from "@/lib/api/server";
import { localize } from "@/lib/api/localize";
import { pickSimilar } from "@/lib/products/similar";
import {
  findCategoryTrail,
  getCategoryProducts,
  getCategoryTree,
} from "@/lib/seo/serverData";

// generateStaticParams, метаданные и Schema.org — в ./layout.jsx

export default async function Page({ params }) {
  const { id } = await params;
  const path = `/products/products/${encodeURIComponent(id)}/`;
  // H1 для поисковиков: с бэкенда, сразу в HTML с сервера.
  // Сама карточка — тоже: фото, цена, описание и характеристики.
  const [{ data: seo, missing }, card, categories] = await Promise.all([
    getServerJSONOrMissing(`${path}seo/`),
    getServerJSONOrMissing(path),
    getCategoryTree(),
  ]);
  // Товара нет на бэкенде — настоящая 404, а не пустая страница с кодом 200.
  // Проверяем и саму карточку: она открывается в любом режиме товара.
  if (missing && card.missing) notFound();

  // Старый адрес с номером (/productdetail/3416/) — на новый с названием
  if (card.data?.slug && id !== card.data.slug) {
    permanentRedirect(productHref(card.data));
  }

  const product = card.data ? localize(card.data) : null;
  const trail = product
    ? findCategoryTrail(categories, (c) => c.id === product.category)
    : null;
  const categoryName = trail?.[trail.length - 1]?.name;
  const similar = categoryName
    ? pickSimilar(await getCategoryProducts(categoryName), product.id)
    : [];

  return (
    <ProductDetail
      seoH1={seo?.h1 || ""}
      initialProduct={product}
      initialTrail={trail?.map(({ id: cid, name, slug }) => ({ id: cid, name, slug }))}
      initialSimilar={similar}
    />
  );
}
