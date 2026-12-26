// hooks/useAddToCart.ts
'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { addCartItemApi } from '../api/add-item';
import { cartKeys } from '../utils/cart.keys';

export const useAddToCart = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: addCartItemApi,
    onSuccess: () => toast.success('Added to cart'),
    onSettled: () => queryClient.invalidateQueries({ queryKey: cartKeys.all }),
  });
};