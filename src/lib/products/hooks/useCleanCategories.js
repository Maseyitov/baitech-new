"use client";
import { useMemo } from "react";
import { useProducts } from "./hooks";
import { useSearchProductsPool } from "./useSearchProductsPool";
import {
  buildCleanCategoryTree,
  countProductsByCategory,
} from "../categoryTree";
import { sortCategoriesByCompanyOrder } from "../categoryOrder";

// Скрывать пустые категории (без товаров ни в ней, ни в подкатегориях).
// ВАЖНО: работает правильно, только если useSearchProductsPool грузит ВСЕ товары.
// Если пул неполный — поставь false, иначе пропадут категории с товарами.
const HIDE_EMPTY_CATEGORIES = true;

/**
 * Чистое дерево категорий для витрины (меню, каталог).
 * В админке используй обычные categories из useProducts — там нужны настоящие данные.
 *
 * У каждой категории:
 *   name        — настоящее название, его отправляем в ?category=…
 *   displayName — чистое название, его показываем
 *   productCount — товаров с учётом подкатегорий (null, пока товары не загрузились)
 */
export const useCleanCategories = () => {
  const { categories, isInitialLoading } = useProducts({ withProducts: false });
  const { data: pool = [], isLoading: isPoolLoading } = useSearchProductsPool();

  const productCounts = useMemo(() => {
    if (!HIDE_EMPTY_CATEGORIES || isPoolLoading || pool.length === 0) {
      return undefined; // пока товаров нет — ничего не скрываем
    }
    return countProductsByCategory(pool);
  }, [pool, isPoolLoading]);

  const cleanCategories = useMemo(
    () =>
      // После чистки ещё раз ставим порядок компании (categoryOrder.js)
      sortCategoriesByCompanyOrder(
        buildCleanCategoryTree(categories, { productCounts }),
      ),
    [categories, productCounts],
  );

  return { categories: cleanCategories, isLoading: isInitialLoading };
};
