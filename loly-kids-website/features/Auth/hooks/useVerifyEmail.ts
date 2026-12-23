'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';
import { verifyEmailApi } from '../api/verify-email';

export const useVerifyEmail = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: verifyEmailApi,
    meta: { inlineError: true },
    onSuccess: () => {
      toast.success('Email verified successfully');
      router.replace('/login');
    },
  });
};