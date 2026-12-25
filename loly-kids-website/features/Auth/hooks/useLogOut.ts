'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { logOutApi } from '../api/logOut';

export const useLogout = () => {
  const router = useRouter();

  return useMutation({
    mutationFn: logOutApi,
    meta: { inlineError: true },
    onSuccess: () => {
      router.refresh()
        router.replace('/');
        
      
    },
  });
};