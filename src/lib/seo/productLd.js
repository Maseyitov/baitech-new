// Разметка Schema.org товара с бэкенда: в ней ещё старые адреса товара и
// категорий (с номерами), меняем их на новые.
import { categoryHref, findCategory, productHref } from "@/lib/catalog/links";
import { pageUrl } from "@/lib/seo/meta";

export function productJsonLd(jsonLd, product, categories) {
  const fixUrl = (value) => {
    if (typeof value !== "string") return value;
    if (product && value === pageUrl(`/productdetail/${product.id}`)) {
      return pageUrl(productHref(product));
    }
    const categoryId = value.match(/\/catalog\/\?category_id=(\d+)$/)?.[1];
    const category =
      categoryId &&
      findCategory(categories, (c) => String(c.id) === categoryId);
    return category ? new URL(categoryHref(category), value).href : value;
  };
  return JSON.stringify(jsonLd, (_, value) => fixUrl(value)).replace(
    /</g,
    "\\u003c",
  );
}
