/**
 * Shared stock resolution & low-stock label helper across ProductCard, Home sections,
 * ProductDetailsScreen, and CartScreen.
 */

export const resolveItemStock = (item, selectedVariant = null) => {
  if (!item) {
    return { hasStockInfo: false, stockCount: Infinity };
  }

  let rawStock = null;

  if (selectedVariant) {
    if (selectedVariant.stock_quantity !== undefined && selectedVariant.stock_quantity !== null) {
      rawStock = selectedVariant.stock_quantity;
    } else if (selectedVariant.quantity !== undefined && selectedVariant.quantity !== null) {
      rawStock = selectedVariant.quantity;
    }
  }

  if (rawStock === null) {
    if (item.stock_quantity !== undefined && item.stock_quantity !== null) {
      rawStock = item.stock_quantity;
    } else if (item.quantity !== undefined && item.quantity !== null) {
      rawStock = item.quantity;
    } else if (Array.isArray(item.variants) && item.variants.length > 0) {
      const variantTotal = item.variants.reduce((sum, v) => {
        const q = Number(v?.stock_quantity ?? v?.quantity ?? 0);
        return sum + (Number.isFinite(q) && q > 0 ? q : 0);
      }, 0);
      rawStock = variantTotal;
    }
  }

  if (rawStock === null || rawStock === undefined || rawStock === '') {
    return { hasStockInfo: false, stockCount: Infinity };
  }

  const numericStock = Number(rawStock);
  if (!Number.isFinite(numericStock)) {
    return { hasStockInfo: false, stockCount: Infinity };
  }

  return {
    hasStockInfo: true,
    stockCount: Math.max(0, Math.floor(numericStock)),
  };
};

export const getLowStockMeta = (hasStockInfo, stockCount) => {
  if (!hasStockInfo) return null;
  if (stockCount <= 0) {
    return {
      text: 'Out of Stock',
      isOutOfStock: true,
      color: '#DC2626',
    };
  }
  if (stockCount < 5) {
    return {
      text: `Only ${stockCount} Left`,
      isOutOfStock: false,
      color: '#EA580C',
    };
  }
  return null;
};
