import serverApi from "../../../../../axios/apiServer";
import { getAgeRangesApi } from "../../../../../features/ageRangesCustomer/api/getAgeRanges";
import { getCategoriesApi } from "../../../../../features/categories/api/getCategories";
import { getProductsApi } from "../../../../../features/products/api/getProducts";
import ProductsView from "../../../../../features/products/components/ProductsView";
import { parseFilters } from "../../../../../features/products/utils/filters";
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'products', '/products');
}

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const params = await searchParams;
  const filters = parseFilters((key) => params[key]);
  const client = serverApi;

  const [products, categories, ageRanges, expensive] = await Promise.all([
  getProductsApi(filters, { client }),
  getCategoriesApi({ client }),
  getAgeRangesApi({ client }),
  // no filters, only the most expensive product
  getProductsApi(
    { ...parseFilters(() => undefined), sort: 'price_desc', pageSize: 1 },
    { client }
  ),
]);
 console.log("products",products)
const highestPrice = expensive.items[0]?.maxEffectivePrice ?? 0;

return (
  <ProductsView
    products={products}
    categories={categories}
    ageRanges={ageRanges}
    filters={filters}
    highestPrice={highestPrice}
  />
);
}
