// app/cart/page.tsx
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { cartKeys } from '../../../../features/cart/utils/cart.keys';
import { getCartApi } from '../../../../features/cart/api/get-cart';
import serverApi from '../../../../axios/apiServer';
import CartView from '../../../../features/cart/components/CartView';


export default async function Page() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({ queryKey: cartKeys.all, queryFn: () => getCartApi({ client: serverApi }) });
    
  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CartView />
    </HydrationBoundary>
  );
}