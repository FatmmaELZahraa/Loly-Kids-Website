'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { updateCartItemApi } from '../api/update-item';
import { cartKeys } from '../utils/cart.keys';

export const useUpdateCartItem = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: updateCartItemApi,
    onSettled: () => queryClient.invalidateQueries({ queryKey: cartKeys.all }),
  });
};