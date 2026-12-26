'use client';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { useTranslations } from 'next-intl';
import { resendVerificationApi } from '../api/resend-verification';

export const useResendVerification = () => {
  const t = useTranslations('Auth');
  return useMutation({
    mutationFn: resendVerificationApi,
    onSuccess: () => toast.success(t('verificationEmailSent')),
  });
};
