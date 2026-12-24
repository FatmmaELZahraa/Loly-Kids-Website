// features/products/filters.ts  (used by server and client)
export const SORT_OPTIONS = [
  { value: 'newest', label: 'Newest' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'name_asc', label: 'Name: A to Z' },
] as const;

export type Sort = (typeof SORT_OPTIONS)[number]['value'];
export const PRICE_MIN = 0;
export const PRICE_STEP = 10;

const toPrice = (value?: string | null) => {
  const n = Number(value);
  return value && Number.isFinite(n) && n >= 0 ? n : undefined;
};

export function parseFilters(get: (key: string) => string | null | undefined) {
  return {
    page: Math.max(1, Number(get('page')) || 1),
    pageSize: 20,
    categoryId: get('categoryId') || undefined,
    ageRangeId: get('ageRangeId') || undefined,
    sort: SORT_OPTIONS.find((o) => o.value === get('sort'))?.value ?? 'newest',
    minPrice: toPrice(get('minPrice')),
    maxPrice: toPrice(get('maxPrice')),
    inStockOnly: get('inStockOnly') === 'true',
  };
}

export type ProductFilters = ReturnType<typeof parseFilters>;