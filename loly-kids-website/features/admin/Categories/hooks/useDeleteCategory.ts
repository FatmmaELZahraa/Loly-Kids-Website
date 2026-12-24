'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { deleteCategoryApi } from '../api/delete-category';
import { categoryKeys } from '../utils/categories.keys';

export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteCategoryApi,
    onSuccess: () => {
      toast.success('Category deleted');
      return queryClient.invalidateQueries({ queryKey: categoryKeys.all });
    },
  });
};
