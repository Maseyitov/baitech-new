"use client";
import { Suspense, useState, useEffect } from "react";
import { useHydrated } from "@/lib/useHydrated";
import styles from "./Navbar.module.scss";
import {
  LayoutGrid,
  Monitor,
  Video,
  FileText,
  BookOpen,
  Wrench,
} from "lucide-react";
import Catalog from "../catalog-menu/Catalog";
import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { useHydratedTranslation } from "@/lib/useHydratedTranslation";
import { useProducts } from "@/lib/products/hooks/hooks";

const CATEGORY_MATCHERS = {
  videoSurveillance: [
    "видеонаблюд",
    "камер",
    "video surveillance",
    "cctv",
    "видеокөз",
  ],
  pcComponents: [
    "компьютер",
    "комплектующ",
    "pc component",
    "hardware",
    "компьютердик",
  ],
};

const NO_PARAMS = new URLSearchParams();

// Параметры адреса известны только в браузере, а меню должно быть уже в HTML:
// иначе оно появляется позже и сдвигает страницу вниз
export default function NavItem() {
  return (
    <Suspense fallback={<NavMenu searchParams={NO_PARAMS} />}>
      <NavMenuWithParams />
    </Suspense>
  );
}

function NavMenuWithParams() {
  return <NavMenu searchParams={useSearchParams()} />;
}

function NavMenu({ searchParams }) {
  const [open, setOpen] = useState(false);
  const { t } = useHydratedTranslation();
  const pathname = usePathname();
  // Пока меню «оживает», ссылки — как на сервере (без категорий из кэша)
  const hydrated = useHydrated();
  const { categories: loadedCategories } = useProducts({ withProducts: false });
  const categories = hydrated ? loadedCategories : undefined;
  const [lastSection, setLastSection] = useState(null);

  useEffect(() => {
    try {
      // eslint-disable-next-line react-hooks/set-state-in-effect -- localStorage есть только в браузере: читаем после монтирования, иначе разметка разойдётся с серверной
      setLastSection(
        localStorage.getItem("lastSection") || "videoSurveillance",
      );
    } catch {}
  }, [pathname, searchParams]);

  const normalizeText = (value) =>
    String(value || "")
      .toLowerCase()
      .replace(/\s+/g, " ")
      .trim();

  const resolveCategoryName = (categoryKey, fallbackName = "") => {
    const topCategories = (categories || []).filter(
      (category) => category?.parent === null,
    );
    const matchers = CATEGORY_MATCHERS[categoryKey] || [];

    const found = topCategories.find((category) => {
      const normalizedName = normalizeText(category?.name);
      return matchers.some((matcher) =>
        normalizedName.includes(normalizeText(matcher)),
      );
    });

    return found?.name || fallbackName;
  };

  const getItemCategory = (item) => {
    if (!item.categoryKey) return "";
    return resolveCategoryName(item.categoryKey, item.fallbackCategory);
  };
  const menuItems = [
    {
      label: t("navbar.catalog"),
      icon: <LayoutGrid size={18} />,
      isCatalog: true,
    },
    {
      label: t("navbar.videoSurveillance"),
      link: "/",
      categoryKey: "videoSurveillance",
      fallbackCategory: t("navbar.videoSurveillance"),
      icon: <Video size={18} />,
    },
    {
      label: t("navbar.pcComponents"),
      link: "/",
      categoryKey: "pcComponents",
      fallbackCategory: t("navbar.pcComponents"),
      icon: <Monitor size={18} />,
    },
    {
      label: t("navbar.solutions"),
      link: "/solution",
      icon: <FileText size={18} />,
    },
    {
      label: t("navbar.courses"),
      link: "/kurs-videonablyudenie",
      icon: <BookOpen size={18} />,
    },
    // {
    //   label: t('navbar.services'),
    //   link: '/services',
    //   newTab: true, // новый флаг
    //   icon: <Wrench size={18} />,
    // },
  ];
  const hasNestedCategory = (category, currentCategory) => {
    if (!category || !currentCategory) return false;
    if (category.name === currentCategory) return true;
    return (category.subcategories || []).some((subcategory) =>
      hasNestedCategory(subcategory, currentCategory),
    );
  };
  const normalizePath = (path) => {
    if (!path) return "/";
    return path.length > 1 ? path.replace(/\/+$/, "") : path;
  };

  const isActive = (item) => {
    if (normalizePath(pathname) !== normalizePath(item.link)) return false;
    const itemCategory = getItemCategory(item);
    if (itemCategory) {
      const currentCategory = searchParams.get("category");
      if (!currentCategory) return item.categoryKey === lastSection;
      if (currentCategory === itemCategory) return true;

      const parentCategory = categories?.find(
        (category) => category.name === itemCategory,
      );
      return hasNestedCategory(parentCategory, currentCategory);
    }
    return true;
  };

  const getHref = (item) => {
    const itemCategory = getItemCategory(item);
    if (itemCategory) {
      return `${item.link}?category=${encodeURIComponent(itemCategory)}`;
    }
    return item.link;
  };

  return (
    <>
      <nav className={`${styles.navContainer} container`} data-snowman-row="">
        {menuItems.map((item, index) =>
          item.isCatalog ? (
            <button
              key={index}
              className={`${styles.navItemCatalog} ${open ? styles.navItemActive : ""}`}
              onClick={() => setOpen((prev) => !prev)}
              type="button"
            >
              <span className={styles.label}>{item.label}</span>
              <span className={styles.icon}>{item.icon}</span>
            </button>
          ) : item.link ? (
            <Link
              key={index}
              href={getHref(item)}
              className={`${styles.navItem} ${isActive(item) ? styles.navItemActive : ""}`}
              {...(item.newTab
                ? { target: "_blank", rel: "noopener noreferrer" }
                : {})}
            >
              <span className={styles.label}>{item.label}</span>
              <span className={styles.icon}>{item.icon}</span>
            </Link>
          ) : (
            <button key={index} className={styles.navItem} type="button">
              <span className={styles.label}>{item.label}</span>
              <span className={styles.icon}>{item.icon}</span>
            </button>
          ),
        )}
      </nav>
      {open && <Catalog onClose={() => setOpen(false)} />}
    </>
  );
}
