'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { updateAgeRangeApi } from '../api/update-age-range';
import type { UpdateAgeRangeValues } from '../schemas/age-range';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { ageRangeKeys } from '../utils/age-ranges.keys';

export const useUpdateAgeRange = (setError: UseFormSetError<UpdateAgeRangeValues>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateAgeRangeApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Age range updated');
      return queryClient.invalidateQueries({ queryKey: ageRangeKeys.all });
    },
    onError: (error, { body }) => setFormErrors(error, body, setError),
  });
};