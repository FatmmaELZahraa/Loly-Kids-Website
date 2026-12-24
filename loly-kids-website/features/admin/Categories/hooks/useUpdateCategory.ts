'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { updateCategoryApi } from '../api/update-category';
import type { UpdateCategoryValues } from '../schemas/category';
import { categoryKeys } from '../utils/categories.keys';

export const useUpdateCategory = (
  setError: UseFormSetError<UpdateCategoryValues>
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCategoryApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Category updated');
      return queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error, { body }) => setFormErrors(error, body, setError),
  });
};
