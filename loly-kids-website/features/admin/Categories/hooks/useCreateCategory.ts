'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { createCategoryApi } from '../api/create-category';
import type { CreateCategoryValues } from '../schemas/category';
import { categoryKeys } from '../utils/categories.keys';
import { toCreateCategoryBody } from '../utils/to-body';

export const useCreateCategory = (
  setError: UseFormSetError<CreateCategoryValues>
) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: CreateCategoryValues) => createCategoryApi(toCreateCategoryBody(values)),
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Category created');
      return queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
    onError: (error, values) => setFormErrors(error, values, setError),
  });
};
