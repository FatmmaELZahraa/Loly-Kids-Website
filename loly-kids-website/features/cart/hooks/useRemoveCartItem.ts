// hooks/useUpdateCartItem.ts
'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateCartItemApi } from '../api/update-item';
import { cartKeys } from '../utils/cart.keys';
import { removeCartItemApi } from '../api/remove-item';

export const useRemoveCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: removeCartItemApi,
    onSettled: () => queryClient.invalidateQueries({ queryKey: cartKeys.all }),
  });
};