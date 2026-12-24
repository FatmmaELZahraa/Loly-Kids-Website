// hooks/useDeleteAddress.ts  (errors go to the global toast)
'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { deleteAddressApi } from '../api/delete-address';

export const useDeleteAddress = () => {
  const router = useRouter();
  return useMutation({ mutationFn: deleteAddressApi, onSuccess: () => router.refresh() });
};