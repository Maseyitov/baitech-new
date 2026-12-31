"use client"
import React, { useState } from 'react';
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination, Autoplay, EffectFade, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/autoplay';
import './HeroBanner.scss';
import { useBanners } from '../../../lib/banners/hooks/hooks';
import { IoChevronBack, IoChevronForward } from 'react-icons/io5';
import Image from 'next/image';
import { getSectionKeyByName } from '@/lib/catalog/sectionCategories';

export function Banner({ categoryName, initialBanners }) {
  const { t } = useTranslation();
  const [prevEl, setPrevEl] = useState(null);
  const [nextEl, setNextEl] = useState(null);

  // Пока браузер грузит баннеры — показываем те, что пришли с сервера
  const { data, isLoading: isPending, error: loadError } = useBanners('main');
  const banners = data ?? initialBanners ?? [];
  const isLoading = isPending && !initialBanners;
  const error = loadError && !initialBanners;

  const pageSection = categoryName ? getSectionKeyByName(categoryName) : null;

  const filteredBanners = pageSection
    ? banners.filter((b) => {
        const bannerSection = getSectionKeyByName(b.title);
        // Баннер без раздела показываем везде, с разделом только в своём
        return !bannerSection || bannerSection === pageSection;
      })
    : banners;

  // Слайды лежат друг на друге, и браузер скачал бы все баннеры сразу (около 2 МБ).
  // Поэтому грузим первый, затем следующий, а остальные — по мере показа.
  const [current, setCurrent] = useState(0);
  const [shownIds, setShownIds] = useState(() => new Set());
  const [firstLoaded, setFirstLoaded] = useState(false);
  const [touched, setTouched] = useState(false);

  const count = filteredBanners.length;
  const isNeeded = (index) =>
    index === current % count ||
    shownIds.has(filteredBanners[index].id) ||
    (firstLoaded && index === (current + 1) % count) ||
    (touched && index === (current - 1 + count) % count);

  const handleSlideChange = (swiper) => {
    const ids = filteredBanners.filter((_, i) => isNeeded(i)).map((b) => b.id);
    setShownIds((prev) => new Set([...prev, ...ids]));
    setCurrent(swiper.realIndex);
  };

  if (isLoading) return <div className="loader"></div>;
  if (error) return null;
  if (filteredBanners.length === 0) return null;

  return (
    <div
      className="hero-banner container"
      onPointerEnter={() => setTouched(true)}
      onTouchStart={() => setTouched(true)}
    >
      <Swiper
        modules={[Pagination, Autoplay, EffectFade, Navigation]}
        spaceBetween={0}
        slidesPerView={1}
        pagination={{ clickable: true, dynamicBullets: false }}
        navigation={{ prevEl, nextEl }}
        autoplay={{ delay: 4000, disableOnInteraction: false, pauseOnMouseEnter: true }}
        effect="fade"
        fadeEffect={{ crossFade: true }}
        loop={filteredBanners.length > 1}
        speed={200}
        className="hero-banner__swiper"
        onSlideChange={handleSlideChange}
      >
        {filteredBanners.map((banner, index) => {
          const backgroundImage = banner.existing_images?.[0]?.image;
          return (
            <SwiperSlide key={banner.id}>
              <div className="banner-slide">
                {backgroundImage && !isNeeded(index) ? (
                  <div className="banner-slide__img" />
                ) : backgroundImage ? (
                  <Image
                    src={backgroundImage}
                    alt={banner.title || 'banner'}
                    width={0}
                    height={0}
                    sizes="100vw"
                    className="banner-slide__img"
                    priority={index === 0}
                    quality={80}
                    loading={index === 0 ? undefined : 'eager'}
                    onLoad={() => setFirstLoaded(true)}
                  />
                ) : (
                  <div className="banner-slide__fallback" />
                )}
                <div className="banner-slide__overlay" />
                <div className="banner-slide__content container" />
              </div>
            </SwiperSlide>
          );
        })}

        <button
          type="button"
          ref={(node) => setPrevEl(node)}
          className="hero-banner__arrow hero-banner__arrow--prev"
          aria-label={t("ui.back")}
        >
          <IoChevronBack size={24} />
        </button>
        <button
          type="button"
          ref={(node) => setNextEl(node)}
          className="hero-banner__arrow hero-banner__arrow--next"
          aria-label={t("ui.forward")}
        >
          <IoChevronForward size={24} />
        </button>
      </Swiper>
    </div>
  );
}