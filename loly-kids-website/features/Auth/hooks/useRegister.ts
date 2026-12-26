'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from '../../../i18n/navigation';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { registerApi } from '../api/register';
import type { RegisterRequest } from '../auth.types';
import { setFormErrors } from '../../../lib/set-form-errors';
import { useTranslations } from 'next-intl';

export const useRegister = (setError: UseFormSetError<RegisterRequest>) => {
  const t = useTranslations('Auth');
  const router = useRouter();

  return useMutation({
    mutationFn: registerApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success(t('accountCreatedSuccessfully'));
      router.push('/signup/success');
    },
    onError: (error, values) => setFormErrors(error, values, setError),
  });
};
