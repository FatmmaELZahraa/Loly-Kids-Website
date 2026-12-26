'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { updateCategoryApi } from '../api/update-category';
import type { UpdateCategoryValues } from '../schemas/category';
import { categoryKeys } from '../utils/categories.keys';
import { toUpdateCategoryBody } from '../utils/to-body';

export const useUpdateCategory = (
  setError: UseFormSetError<UpdateCategoryValues>
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, values }: { id: string; values: UpdateCategoryValues }) =>
      updateCategoryApi({ id, body: toUpdateCategoryBody(values) }),
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Category updated');
      return queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error, { values }) => setFormErrors(error, values, setError),
  });
};
