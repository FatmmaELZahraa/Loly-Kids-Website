'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from '../../../i18n/navigation';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { verifyEmailApi } from '../api/verify-email';

export const useVerifyEmail = () => {
  const t = useTranslations('Auth');
  const router = useRouter();

  return useMutation({
    mutationFn: verifyEmailApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success(t('emailVerifiedSuccessfully'));
      router.replace('/login');
    },
  });
};
