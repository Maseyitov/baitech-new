import ProductDetail from "@/components/product/ProductDetail";
import React, { Suspense } from "react";
import { getServerJSON } from "@/lib/api/server";

// generateStaticParams, метаданные и Schema.org — в ./layout.jsx

export default async function Page({ params }) {
  const { id } = await params;
  // H1 для поисковиков: с бэкенда, сразу в HTML с сервера
  const seo = await getServerJSON(
    `/products/products/${encodeURIComponent(id)}/seo/`,
  );
  return (
    <Suspense fallback={<div className="loader"></div>}>
      <ProductDetail seoH1={seo?.h1 || ""} />
    </Suspense>
  );
}
