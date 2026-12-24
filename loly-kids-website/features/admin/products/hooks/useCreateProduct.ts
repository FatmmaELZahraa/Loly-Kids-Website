// hooks/useCreateProduct.ts
'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { createProductApi } from '../api/create-product';
import { ProductValues } from '../schemas/schema';
import { adminProductKeys } from '../utils/products.keys';
import { setFormErrors } from '../../../../lib/set-form-errors';

export const useCreateProduct = (setError: UseFormSetError<ProductValues>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createProductApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Product created');
      return queryClient.invalidateQueries({ queryKey: adminProductKeys.all });
    },
    onError: (error, body) => setFormErrors(error, body as unknown as ProductValues, setError),
  });
};