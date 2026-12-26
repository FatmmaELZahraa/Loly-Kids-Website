// hooks/usePlaceOrder.ts
'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '../../../i18n/navigation';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';

import { placeOrderApi, PlaceOrderBody } from '../api/place-order';
import { CheckoutValues } from '../schemas/schema';
import { cartKeys } from '../../cart/utils/cart.keys';
import { setFormErrors } from '../../../lib/set-form-errors';
import { useRef } from 'react';

export const usePlaceOrder = (setError: UseFormSetError<CheckoutValues>, getValues: () => CheckoutValues) => {
  const router = useRouter();
  const queryClient = useQueryClient();
   const attempt = useRef({ body: '', key: '' });
  return useMutation({
   mutationFn: (body: PlaceOrderBody) => {
  const json = JSON.stringify(body);
  if (attempt.current.body !== json) {
    attempt.current = { body: json, key: crypto.randomUUID() };
  }
  return placeOrderApi(body, attempt.current.key);
},
    meta: { inlineError: true },
     onSuccess: (order) => {
      sessionStorage.setItem('lastOrder', JSON.stringify(order));
      toast.success('Order placed');
      router.replace('/confirmorder');
      queryClient.invalidateQueries({ queryKey: cartKeys.all });
    },
    onError: (error) => setFormErrors(error, getValues(), setError),
  });
};
