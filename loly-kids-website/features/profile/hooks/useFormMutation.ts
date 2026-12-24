// hooks/useFormMutation.ts  (shared by all profile forms)
'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { FieldValues, UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { setFormErrors } from '../../../lib/set-form-errors';
import { profileKeys } from '../utils/profile.keys';

export function useFormMutation<TBody, TValues extends FieldValues>(
  mutationFn: (body: TBody) => Promise<unknown>,
  setError: UseFormSetError<TValues>,
  message: string
) {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    
    mutationFn,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success(message);
      return queryClient.invalidateQueries({ queryKey: profileKeys.me });
    },
    onError: (error, body) => setFormErrors(error, body as unknown as TValues, setError),
  });
}