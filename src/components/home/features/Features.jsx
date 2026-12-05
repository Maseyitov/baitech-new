"use client";
import React, { useMemo } from "react";
import "./style.scss";
import { useRouter } from "next/navigation";
import { useProducts } from "@/lib/products/hooks/hooks";
import { useSearchProductsPool } from "@/lib/products/hooks/useSearchProductsPool";

import HivideoImg from "../../../../assets/png/HIVIDEO.png";
import LinkffImg from "../../../../assets/png/LinkFF.png";
import HikvisionImg from "../../../../assets/png/HIKVISION.png";
import TplinkImg from "../../../../assets/png/tp-link.png";
import DahuaImg from "../../../../assets/png/dahua.png";
import AjaxImg from "../../../../assets/png/ajax.png";
import PantumImg from "../../../../assets/png/PANTUM.png";
import MsiImg from "../../../../assets/png/msi.png";
import CanonImg from "../../../../assets/png/canon.png";
import Image from "next/image";

// Какие бренды показывать для каждой категории (порядок = порядок на экране)
const CATEGORY_BRANDS = {
  all: ["ajax", "dahua", "hikvision", "pantum", "linkff"], // главная
  video: ["hivideo", "hikvision", "dahua", "linkff", "ajax"], // Видеонаблюдение
  pc: ["tplink", "canon", "linkff", "msi", "pantum"], // Комплектующие ПК
};

const VIDEO_MATCHERS = ["видеонаблюд", "камер", "cctv"];
const PC_MATCHERS = ["комплектующ", "компьютер", "пк"];

const BRAND_META = {
  hivideo: { image: HivideoImg },
  linkff: { image: LinkffImg },
  hikvision: { image: HikvisionImg },
  tplink: { image: TplinkImg },
  dahua: { image: DahuaImg },
  ajax: { image: AjaxImg },
  pantum: { image: PantumImg },
  msi: { image: MsiImg },
  canon: { image: CanonImg },
};

// «TP-Link», «TP LINK», «tplink» → «tplink»
const normalizeBrand = (name) =>
  String(name || "")
    .toLowerCase()
    .replace(/[^a-z0-9а-яё]/g, "");

// К какому логотипу относится бренд (или null)
const getBrandKey = (brandName) => {
  const normalized = normalizeBrand(brandName);
  if (!normalized) return null;
  return (
    Object.keys(BRAND_META).find(
      (key) => normalized.includes(key) || key.includes(normalized),
    ) || null
  );
};

const getCategoryBrands = (categoryName) => {
  if (!categoryName) return CATEGORY_BRANDS.all;
  const lower = categoryName.toLowerCase();
  if (VIDEO_MATCHERS.some((m) => lower.includes(m)))
    return CATEGORY_BRANDS.video;
  if (PC_MATCHERS.some((m) => lower.includes(m))) return CATEGORY_BRANDS.pc;
  return CATEGORY_BRANDS.all;
};

function Features({ categoryName }) {
  const { brands, isInitialLoading } = useProducts({ withProducts: false });
  // Те же товары, что грузит поиск в шапке (берутся из кэша, второго запроса нет)
  const { data: pool = [] } = useSearchProductsPool();
  const router = useRouter();

  // Сколько товаров у каждого бренда — чтобы из дублей выбрать «настоящий»
  const productCountByBrand = useMemo(() => {
    const counts = {};
    pool.forEach((product) => {
      const id =
        product?.brand && typeof product.brand === "object"
          ? product.brand.id
          : product?.brand;
      if (id != null) counts[id] = (counts[id] || 0) + 1;
    });
    return counts;
  }, [pool]);

  // Одна карточка на каждый логотип, даже если на бэке брендов-дублей несколько
  const brandCards = useMemo(() => {
    const allowedKeys = getCategoryBrands(categoryName);
    return allowedKeys
      .map((key) => {
        const candidates = (brands || []).filter(
          (brand) => getBrandKey(brand.name) === key,
        );
        if (candidates.length === 0) return null;
        // Из дублей берём бренд с наибольшим числом товаров
        const best = [...candidates].sort(
          (a, b) =>
            (productCountByBrand[b.id] || 0) - (productCountByBrand[a.id] || 0),
        )[0];
        return { key, brand: best, meta: BRAND_META[key] };
      })
      .filter(Boolean);
  }, [brands, categoryName, productCountByBrand]);

  if (isInitialLoading) {
    return (
      <div className="features">
        <div className="features__container container">
          {Array.from({ length: 5 }).map((_, i) => (
            <div key={i} className="feature-card feature-card--skeleton" />
          ))}
        </div>
      </div>
    );
  }

  if (brandCards.length === 0) return null;

  return (
    <div className="features">
      <div className="features__container">
        {brandCards.map(({ key, brand, meta }) => (
          <div
            key={key}
            className="feature-card"
            onClick={() => router.push(`/catalog/?brand=${brand.id}`)}
          >
            <Image
              className="feature-card__full-img"
              src={meta.image.src ?? meta.image}
              alt={brand.name}
              draggable={false}
              fill
            />
          </div>
        ))}
      </div>
    </div>
  );
}

export default Features;
