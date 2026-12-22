"use client";

import React, { useMemo } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import Card from "../../ui/card/Card";
import { useProducts } from "@/lib/products/hooks/hooks";
import { pickSimilar } from "@/lib/products/similar";
import { useTranslation } from "react-i18next";
import { IoChevronBackOutline, IoChevronForwardOutline } from "react-icons/io5";

const DESKTOP_PER_VIEW = 4;

// Круглые белые стрелки, как в «Рекомендациях» на главной
const NAV_CLASS =
  "absolute top-1/2 -translate-y-1/2 z-10 flex items-center justify-center " +
  "w-[34px] h-[34px] md:w-[42px] md:h-[42px] p-0 rounded-full " +
  "border border-[#d7dfeb] bg-white text-[#0e2e5b] cursor-pointer " +
  "shadow-[0_6px_14px_rgba(14,46,91,0.12)] transition-colors duration-200 " +
  "hover:bg-[#0e2e5b] hover:text-white hover:border-[#0e2e5b]";

const CardSkeleton = () => (
  <div className="card-skeleton animate-pulse">
    <div className="bg-gray-200 h-48 rounded-lg mb-3"></div>
    <div className="space-y-2">
      <div className="h-4 bg-gray-200 rounded w-3/4"></div>
      <div className="h-4 bg-gray-200 rounded w-1/2"></div>
    </div>
  </div>
);

/**
 * Похожие товары на странице товара.
 * @param {string} categoryName — категория текущего товара
 * @param {number|string} currentProductId — id текущего товара (исключаем его)
 * @param {object[]} initialProducts — готовый список с сервера, пока грузится свежий
 */
export function SimilarProducts({
  categoryName,
  currentProductId,
  initialProducts,
}) {
  const { t } = useTranslation();

  const {
    products = [],
    isLoading: isPending,
    isError: isFailed,
  } = useProducts({
    category: categoryName || "",
  });

  const hasInitial = Boolean(initialProducts?.length);
  const isLoading = isPending && !hasInitial;
  const isError = isFailed && !hasInitial;

  const items = useMemo(
    () =>
      hasInitial && (isPending || isFailed)
        ? initialProducts
        : pickSimilar(products, currentProductId),
    [
      hasInitial,
      isPending,
      isFailed,
      initialProducts,
      products,
      currentProductId,
    ],
  );

  // Минимум 1 товар — иначе блок не показываем
  if (!categoryName || isError) return null;
  if (!isLoading && items.length === 0) return null;

  // Бесконечная прокрутка и стрелки — только когда товаров больше 4.
  // При 1–4 товарах loop ломает Swiper, а листать всё равно нечего.
  const canLoop = !isLoading && items.length > DESKTOP_PER_VIEW;

  return (
    <section className="w-full max-w-[1350px] mx-auto pt-[20px] md:pt-[30px] pb-[10px]">
      <h2 className="text-[20px] md:text-[28px] font-semibold leading-tight text-[#1a1a1a] mb-[10px]">
        {t("similarProducts.title", "Похожие товары")}
      </h2>

      {/* На телефоне/планшете карусель во всю ширину экрана (выходит за
          отступ p-[20px] страницы товара), как «Рекомендации» на главной */}
      <div className="relative pt-[10px] -mx-[20px] xl:mx-0">
        {canLoop && (
          <>
            <button
              type="button"
              className={`similar-products-prev ${NAV_CLASS} left-[6px] min-[1340px]:left-[-18px]`}
              aria-label="Previous products"
            >
              <IoChevronBackOutline size={22} />
            </button>
            <button
              type="button"
              className={`similar-products-next ${NAV_CLASS} right-[6px] min-[1340px]:right-[-18px]`}
              aria-label="Next products"
            >
              <IoChevronForwardOutline size={22} />
            </button>
          </>
        )}

        <Swiper
          // key заставляет Swiper пересоздаться после загрузки,
          // иначе loop не включится (он не меняется «на лету»)
          key={isLoading ? "loading" : `loaded-${items.length}`}
          modules={[Navigation]}
          loop={canLoop}
          grabCursor
          spaceBetween={8}
          slidesPerView={1.5}
          // На телефоне карточка по центру, по бокам видны соседние —
          // как в «Рекомендациях». Без loop центрирование оставило бы
          // пустое место слева, поэтому только когда товаров больше 4.
          centeredSlides={canLoop}
          // Свои круглые стрелки по классам. Если передать navigation={true},
          // Swiper добавляет ещё и стандартные синие стрелки
          navigation={
            canLoop
              ? {
                  prevEl: ".similar-products-prev",
                  nextEl: ".similar-products-next",
                }
              : false
          }
          breakpoints={{
            380: {
              slidesPerView: 1.5,
              spaceBetween: 8,
              centeredSlides: canLoop,
            },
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
            1200: {
              slidesPerView: DESKTOP_PER_VIEW,
              spaceBetween: 20,
              centeredSlides: false,
            },
          }}
          className="similarProductsSwiper !px-[5px] !py-[10px] [&_.swiper-slide]:!h-auto [&_.swiper-button-prev]:!hidden [&_.swiper-button-next]:!hidden"
        >
          {isLoading
            ? [...Array(DESKTOP_PER_VIEW)].map((_, i) => (
                <SwiperSlide key={`skeleton-${i}`}>
                  <CardSkeleton />
                </SwiperSlide>
              ))
            : items.map((product) => (
                <SwiperSlide key={product.id}>
                  <Card product={product} />
                </SwiperSlide>
              ))}
        </Swiper>
      </div>
    </section>
  );
}

export default SimilarProducts;
