'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { resetPasswordApi } from '../api/reset-password';
import type { ResetPasswordValues } from '../schemas/reset-password';
import { setFormErrors } from '../../../lib/set-form-errors';

export const useResetPassword = (setError: UseFormSetError<ResetPasswordValues>) => {
  const router = useRouter();

  return useMutation({
    mutationFn: resetPasswordApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Password updated successfully');
      router.replace('/login');
    },
    onError: (error, { newPassword }) =>
      setFormErrors(error, { newPassword, confirmPassword: '' }, setError),
  });
};