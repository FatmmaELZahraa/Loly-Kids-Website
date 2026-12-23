'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { registerApi } from '../api/register';
import type { RegisterRequest } from '../auth.types';
import { setFormErrors } from '../../../lib/set-form-errors';

export const useRegister = (setError: UseFormSetError<RegisterRequest>) => {
  const router = useRouter();

  return useMutation({
    mutationFn: registerApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Account created successfully');
      router.push('/signup/success');
    },
    onError: (error, values) => setFormErrors(error, values, setError),
  });
};
