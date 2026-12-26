import { HomePage } from "../../../../components/HomePage";
import serverApi from "../../../../axios/apiServer";
import { getCategoriesApi } from "../../../../features/categories/api/getCategories";
import { getProductsApi } from "../../../../features/products/api/getProducts";
import { parseFilters } from "../../../../features/products/utils/filters";
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'home', '/');
}


export default async function Home({ searchParams }: { searchParams: Promise<Record<string, string | undefined>> }) {
  const params = await searchParams;
  const page = Math.max(1, Number(params.page) || 1);
  const baseFilters = parseFilters(() => undefined);
  const [arrivalsResult, categoriesResult] = await Promise.allSettled([
    getProductsApi({ ...baseFilters, sort: 'newest', pageSize: 8, page }, { client: serverApi }),
    getCategoriesApi({ client: serverApi }),
  ]);
  const categories = categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];
  const flattenCategories = (items: typeof categories): typeof categories => items.flatMap((item) => [item, ...flattenCategories(item.children ?? [])]);
  const gamesCategory = flattenCategories(categories).find(({ name }) => /^(games?|ألعاب|العاب)$/i.test(name.trim()));
  const gamesResult = gamesCategory
    ? await Promise.allSettled([getProductsApi({ ...baseFilters, categoryId: gamesCategory.id, page: 1, pageSize: 5, sort: 'newest' }, { client: serverApi })])
    : [];
  const arrivals = arrivalsResult.status === 'fulfilled' ? arrivalsResult.value : null;
  const games = gamesResult[0]?.status === 'fulfilled' ? gamesResult[0].value : null;

  return <HomePage arrivals={arrivals} arrivalsError={arrivalsResult.status === 'rejected'} games={games} gamesError={Boolean(gamesCategory) && gamesResult[0]?.status === 'rejected'} />;
}
