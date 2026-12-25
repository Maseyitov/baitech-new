"use client";
import React, { useMemo } from "react";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import Breadcrumb from "./ui/Breadcrumb/Breadcrumb.jsx";
import ProductCard from "./ui/product-card/ProductCard.jsx";
// import Description from "./ui/description/Description.jsx"; // старое описание
import ProductDescription from "./ui/description/ProductDescription.jsx";
// import ProductSpecs from "./ui/ProductSpecs/ProductSpecs.jsx"; // старые характеристики
import ProductSpecsBlock from "./ui/description/ProductSpecsBlock.jsx";
// import { PopularCard } from "./popular-card/PopularCard.jsx"; // старый блок «Похожие товары»
import SimilarProducts from "@/components/product/similar-products/SimilarProducts";
import { useTranslation } from "react-i18next";
import { useProducts } from "@/lib/products/hooks/hooks";
import { productApi } from "@/lib/products/api/useProducts";
import { categoryHref } from "@/lib/catalog/links";

// Ищет путь от корня дерева до нужной категории
function findCategoryPath(tree, matcher, trail = []) {
  for (const node of tree || []) {
    const next = [...trail, node];
    if (matcher(node)) return next;
    const found = findCategoryPath(node.subcategories, matcher, next);
    if (found) return found;
  }
  return null;
}

// initial* — данные с сервера: видны сразу и поисковикам, и покупателю
function ProductDetail({ seoH1, initialProduct, initialTrail, initialSimilar }) {
  const { t } = useTranslation();
  const { id: param } = useParams();
  // В адресе — название товара, а всё остальное работает по номеру
  const id = initialProduct?.id ? String(initialProduct.id) : param;
  const { categories } = useProducts({ withProducts: false });

  // ВАЖНО: ключ и функция должны совпадать с теми, что использует ProductCard,
  // тогда react-query возьмёт данные из кэша без второго запроса
  const { data: product } = useQuery({
    queryKey: ["product", id],
    queryFn: () => productApi.getById(id),
    enabled: !!id,
    initialData: initialProduct ?? undefined,
    initialDataUpdatedAt: 0,
  });

  // Путь категорий текущего товара (нужен и для крошек, и для похожих товаров)
  const categoryTrail = useMemo(() => {
    if (!product) return null;

    // category может быть id, названием или объектом
    const cat = product.category;
    const catId = typeof cat === "object" ? cat?.id : cat;
    const catName = typeof cat === "object" ? cat?.name : cat;

    return (
      findCategoryPath(
        categories,
        (c) => c.id === catId || (catName && c.name === catName),
      ) ||
      initialTrail ||
      null
    );
  }, [product, categories, initialTrail]);

  // Название категории товара — по нему ищем похожие товары
  const categoryName = useMemo(() => {
    const last = categoryTrail?.[categoryTrail.length - 1];
    if (last?.name) return last.name;
    const cat = product?.category;
    if (cat && typeof cat === "object") return cat.name || "";
    return typeof cat === "string" ? cat : "";
  }, [categoryTrail, product]);

  const items = useMemo(() => {
    const crumbs = [
      { label: t("aboutCompany.breadcrumbs.home"), path: "/" },
      { label: t("navbar.catalog"), path: "/catalog/" },
    ];

    if (!product) return crumbs;

    (categoryTrail || []).forEach((c) => {
      crumbs.push({
        label: c.name,
        path: categoryHref(c),
      });
    });

    // последний пункт — текущий товар, без ссылки
    crumbs.push({ label: product.name, path: "" });
    return crumbs;
  }, [product, categoryTrail, t]);

  return (
    <div
      className="xl:p-[0px] p-[20px]"
      style={{ maxWidth: "1279px", margin: "0 auto", marginBottom: "50px" }}
    >
      <Breadcrumb items={items} />
      <ProductCard
        productId={id}
        seoH1={seoH1}
        initialProduct={initialProduct}
      />

      {/* Описание и Характеристики: закрыты по умолчанию,
          открытое на этом товаре запоминается */}
      {product && (
        <>
          <ProductDescription text={product.description} productId={id} />
          <ProductSpecsBlock
            characteristics={product.characteristics}
            productId={id}
          />
        </>
      )}

      <SimilarProducts
        categoryName={categoryName}
        currentProductId={id}
        initialProducts={initialSimilar}
      />
    </div>
  );
}

export default ProductDetail;
