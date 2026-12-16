import ProductDetail from "@/components/product/ProductDetail";
import React, { Suspense } from "react";
import { notFound } from "next/navigation";
import { getServerJSONOrMissing } from "@/lib/api/server";

// generateStaticParams, метаданные и Schema.org — в ./layout.jsx

export default async function Page({ params }) {
  const { id } = await params;
  // H1 для поисковиков: с бэкенда, сразу в HTML с сервера
  const { data: seo, missing } = await getServerJSONOrMissing(
    `/products/products/${encodeURIComponent(id)}/seo/`,
  );
  // Товара нет на бэкенде — настоящая 404, а не пустая страница с кодом 200.
  // Проверяем и саму карточку: она открывается в любом режиме товара.
  if (missing) {
    const product = await getServerJSONOrMissing(
      `/products/products/${encodeURIComponent(id)}/`,
    );
    if (product.missing) notFound();
  }
  return (
    <Suspense fallback={<div className="loader"></div>}>
      <ProductDetail seoH1={seo?.h1 || ""} />
    </Suspense>
  );
}
