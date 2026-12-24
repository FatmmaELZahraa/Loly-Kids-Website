// hooks/useDeleteProduct.ts
'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { deleteProductApi } from '../api/product-actions';

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: deleteProductApi,
    onSuccess: () => {
      toast.success('Product deleted');
      return queryClient.invalidateQueries({ queryKey: ['admin', 'products'] });
    },
  });
};