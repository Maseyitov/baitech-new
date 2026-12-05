import ProductDetail from "@/components/product/ProductDetail";
import React, { Suspense } from "react";

// generateStaticParams, метаданные и Schema.org — в ./layout.jsx

export default function Page({ params }) {
  return (
    <Suspense fallback={<div className="loader"></div>}>
      <ProductDetail params={params} />
    </Suspense>
  );
}
