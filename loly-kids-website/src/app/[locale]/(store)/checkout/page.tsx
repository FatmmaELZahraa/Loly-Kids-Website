// app/checkout/page.tsx
import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { cartKeys } from '../../../../../features/cart/utils/cart.keys';
import { getCartApi } from '../../../../../features/cart/api/get-cart';
import serverApi from '../../../../../axios/apiServer';
import { getPaymentMethodsApi } from '../../../../../features/checkout/api/get-payment-methods';
import CheckoutView from '../../../../../features/checkout/components/CheckoutView';
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'checkout', '/checkout', { noIndex: true });
}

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
