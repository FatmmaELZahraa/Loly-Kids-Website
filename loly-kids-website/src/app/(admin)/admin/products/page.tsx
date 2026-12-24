// app/admin/products/page.tsx
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { adminProductKeys } from '../../../../../features/admin/products/utils/products.keys';
import { getAdminProductsApi } from '../../../../../features/admin/products/api/get-products';
import serverApi from '../../../../../axios/apiServer';
import ProductsManager from '../../../../../features/admin/products/components/ProductsManager';


export default async function Page() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: adminProductKeys.list(1),
    queryFn: () => getAdminProductsApi(1, { client: serverApi }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProductsManager />
    </HydrationBoundary>
  );
}