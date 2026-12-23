'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import { deleteAgeRangeApi } from '../api/delete-age-range';
import { ageRangeKeys } from '../utils/age-ranges.keys';

export const useDeleteAgeRange = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteAgeRangeApi, // errors are shown by the global toast
    onSuccess: () => {
      toast.success('Age range deleted');
      return queryClient.invalidateQueries({ queryKey: ageRangeKeys.all });
    },
  });
};