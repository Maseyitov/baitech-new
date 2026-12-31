"use client";

import React, { useMemo, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import "./recommendations.scss";
import Card from "../../ui/card/Card";
import { useProducts } from "@/lib/products/hooks/hooks";
import { useQuery } from "@tanstack/react-query";
import { retryOnFailure } from "@/lib/api/retry";
import { productApi } from "@/lib/products/api/useProducts";
import { useTranslation } from "react-i18next";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  getRecommendCategory,
  getSectionIds,
  pickRecommended,
} from "@/lib/products/recommended";
import { categoryHref } from "@/lib/catalog/links";

const CardSkeleton = () => (
  <div className="card-skeleton animate-pulse">
    <div className="bg-gray-200 h-48 rounded-lg mb-3"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
  </div>
);

// initialProducts — товары с сервера: видны сразу, пока браузер грузит свежие
export function Recommendations({ categoryName, initialProducts }) {
  const { t } = useTranslation();
  const { categories } = useProducts({ withProducts: false });

  // Какую категорию на самом деле показываем в рекомендациях
  const recommendCategory = useMemo(
    () => getRecommendCategory(categoryName, categories),
    [categoryName, categories],
  );

  const {
    products = [],
    isLoading: isCategoryLoading,
    isError,
  } = useProducts({ category: recommendCategory });

  // ★-товары, отмеченные менеджером в админке (без добивки новыми)
  const { data: starred = [], isLoading: isStarredLoading } = useQuery({
    queryKey: ["products", "recommended", "starred"],
    queryFn: () => productApi.getRecommended({ limit: 48, fill: 0 }),
    retry: retryOnFailure,
  });
  const hasInitial = Boolean(initialProducts?.length);
  const isPending = isCategoryLoading || isStarredLoading;
  const isLoading = isPending && !hasInitial;

  const sectionIds = useMemo(
    () => getSectionIds(categories, categoryName),
    [categories, categoryName],
  );

  const prevRef = useRef(null);
  const nextRef = useRef(null);

  const recommendedProducts = useMemo(() => {
    if (hasInitial && (isPending || isError || sectionIds.size === 0))
      return initialProducts;
    return pickRecommended({ starred, sectionIds, products });
  }, [
    hasInitial,
    isPending,
    isError,
    initialProducts,
    starred,
    sectionIds,
    products,
  ]);

  if (isError && !hasInitial) {
    return (
      <div className="recommendations">
        <h2 className="recommendations__title">{t("recommendations.title")}</h2>
        <div className="recommendations__error">
          <p className="text-center text-red-500 py-8">
            {t("recommendations.error")}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="recommendations">
      <div className="recommendations__head">
        <h2 className="recommendations__title">{t("recommendations.title")}</h2>

        <Link
          href={
            recommendCategory ? categoryHref(recommendCategory) : "/catalog/"
          }
          className="recommendations__all"
        >
          {t("recommendations.all", "Смотреть все")}
          <ArrowRight size={18} />
        </Link>
      </div>
      <div className="recommendations-carousel">
        <button
          ref={prevRef}
          className="recommendations__nav recommendations__nav--prev"
          aria-label="Previous products"
        >
          <IoChevronBackOutline size={22} />
        </button>
        <button
          ref={nextRef}
          className="recommendations__nav recommendations__nav--next"
          aria-label="Next products"
        >
          <IoChevronForwardOutline size={22} />
        </button>

        <Swiper
          modules={[Navigation, Pagination]}
          spaceBetween={10}
          slidesPerView={1.5}
          centeredSlides
          pagination={false}
          navigation
          onBeforeInit={(swiper) => {
            swiper.params.navigation.prevEl = prevRef.current;
            swiper.params.navigation.nextEl = nextRef.current;
          }}
          loop
          grabCursor
          breakpoints={{
            380: { slidesPerView: 1.5, spaceBetween: 8, centeredSlides: true },
            640: {
              slidesPerView: 2.2,
              spaceBetween: 10,
              centeredSlides: false,
            },
            768: {
              slidesPerView: 3.2,
              spaceBetween: 18,
              centeredSlides: false,
            },
            1024: {
              slidesPerView: 3.2,
              spaceBetween: 20,
              centeredSlides: false,
            },
            1200: { slidesPerView: 4, spaceBetween: 20, centeredSlides: false },
          }}
          className="recommendationsSwiper"
        >
          {isLoading ? (
            [...Array(6)].map((_, index) => (
              <SwiperSlide key={`skeleton-${index}`}>
                <CardSkeleton />
              </SwiperSlide>
            ))
          ) : recommendedProducts.length === 0 ? (
            <div className="w-full text-center py-8 text-gray-500">
              {t("ui.noRecommendations")}
            </div>
          ) : (
            recommendedProducts.map((product) => (
              <SwiperSlide key={product.id}>
                <Card product={product} />
              </SwiperSlide>
            ))
          )}
        </Swiper>
      </div>
    </div>
  );
}
