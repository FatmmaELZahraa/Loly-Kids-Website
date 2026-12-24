import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import serverApi from '../../../../../axios/apiServer';
import CategoriesClient from '../../../../../features/admin/Categories/components/CategoriesClient';
import { categoryKeys } from '../../../../../features/admin/Categories/utils/categories.keys';
import { getAdminCategoriesApi } from '../../../../../features/admin/Categories/api/get-categories';

export default async function CategoriesPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: categoryKeys.all,
    queryFn: () => getAdminCategoriesApi({ client: serverApi }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CategoriesClient />
    </HydrationBoundary>
  );
}
