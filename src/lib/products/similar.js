const MAX_ITEMS = 8;

const hasImage = (product) =>
  Boolean(product?.existing_images?.length || product?.image);

// Похожие товары: без текущего; сначала в наличии и с фото; максимум 8
export const pickSimilar = (products, currentProductId) =>
  (products || [])
    .filter((p) => String(p.id) !== String(currentProductId))
    .sort(
      (a, b) =>
        (a.is_available === false) - (b.is_available === false) ||
        hasImage(b) - hasImage(a),
    )
    .slice(0, MAX_ITEMS);
