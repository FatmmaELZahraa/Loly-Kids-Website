'use client';
import { QueryClient, useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '../../../i18n/navigation';
import type { UseFormSetError } from 'react-hook-form';
import { loginApi } from '../api/login';
import type { LoginRequest } from '../auth.types';
import type { LoginValues } from '../schemas/login';
import { setFormErrors } from '../../../lib/set-form-errors';
import { cartKeys } from '../../cart/utils/cart.keys';

export const useLogin = (setError: UseFormSetError<LoginValues>) => {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: loginApi,
    meta: { inlineError: true },

    onSuccess: async ({ user }) => {
      if (!user.emailVerified) {
        sessionStorage.setItem('verifyIdentifier', user.email);
        router.push('/resend-verification');
        return;
      }

      await queryClient.invalidateQueries({
        queryKey: cartKeys.all,
      });

      if (user.role === 'Admin') {
        router.replace('/admin/products');
      } else if (user.role === 'Customer') {
        router.replace('/');
      }

      router.refresh();
    },

    onError: (error, values: LoginRequest) => {
      setFormErrors(error, values, setError);
    },
  });
};
