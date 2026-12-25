// hooks/useCart.ts
'use client';
import { useQuery } from '@tanstack/react-query';
import { getCartApi } from '../api/get-cart';
import { cartKeys } from '../utils/cart.keys';

export const useCart = () =>
  useQuery({
    queryKey: cartKeys.all,
    queryFn: ({ signal }) => getCartApi({ signal }),
    staleTime: 30_000,
  });