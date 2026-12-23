'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import type { UseFormSetError } from 'react-hook-form';
import { loginApi } from '../api/login';
import type { LoginRequest } from '../auth.types';
import type { LoginValues } from '../schemas/login';
import { setFormErrors } from '../../../lib/set-form-errors';

export const useLogin = (setError: UseFormSetError<LoginValues>) => {
  const router = useRouter();

  return useMutation({
    mutationFn: loginApi,
    meta: { inlineError: true },
    onSuccess: ({ user }) => {
      if (!user.emailVerified) {
        sessionStorage.setItem('verifyIdentifier', user.email);
        router.push('/resend-verification');
        return;
      }
      if (user.role === 'Admin') {
        router.replace('/admin/products');
      } else if (user.role === 'Customer') {
        router.replace('/');
      }
    },
    onError: (error, values: LoginRequest) => setFormErrors(error, values, setError),
  });
};