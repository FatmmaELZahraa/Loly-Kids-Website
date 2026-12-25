// app/checkout/page.tsx
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { cartKeys } from '../../../../features/cart/utils/cart.keys';
import { getCartApi } from '../../../../features/cart/api/get-cart';
import serverApi from '../../../../axios/apiServer';
import { getPaymentMethodsApi } from '../../../../features/checkout/api/get-payment-methods';
import CheckoutView from '../../../../features/checkout/components/CheckoutView';


export default async function Page() {
  const queryClient = new QueryClient();
  await Promise.all([
    queryClient.prefetchQuery({ queryKey: cartKeys.all, queryFn: () => getCartApi({ client: serverApi }) }),
    queryClient.prefetchQuery({ queryKey: ['payment-methods'], queryFn: () => getPaymentMethodsApi(serverApi) }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <CheckoutView />
    </HydrationBoundary>
  );
}