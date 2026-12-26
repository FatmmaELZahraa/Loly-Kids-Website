'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from '../../../i18n/navigation';
import { googleLoginApi } from '../api/google-login';

export const useGoogleSignIn = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: googleLoginApi,
    onSuccess: () => router.replace('/'),
  });
};
