'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { createAgeRangeApi } from '../api/create-age-range';
import type { CreateAgeRangeValues } from '../schemas/age-range';
import { ageRangeKeys } from '../utils/age-ranges.keys';
import { setFormErrors } from '../../../../lib/set-form-errors';

export const useCreateAgeRange = (setError: UseFormSetError<CreateAgeRangeValues>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createAgeRangeApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Age range created');
      return queryClient.invalidateQueries({ queryKey: ageRangeKeys.all });
    },
    onError: (error, values) => setFormErrors(error, values, setError),
  });
};