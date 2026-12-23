'use client';
import { useMutation } from '@tanstack/react-query';
import { toast } from 'sonner';
import { resendVerificationApi } from '../api/resend-verification';

export const useResendVerification = () =>
  useMutation({
    mutationFn: resendVerificationApi,
    onSuccess: () => toast.success('Verification email sent'),
  });