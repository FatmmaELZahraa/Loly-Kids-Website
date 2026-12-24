// hooks/useDeleteAddress.ts  (errors go to the global toast)
'use client';
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { deleteAddressApi } from '../api/delete-address';
import { setDefaultAddressApi } from '../api/set-default-address';

export const useSetDefaultAddress = () => {
  const router = useRouter();
  return useMutation({ mutationFn: setDefaultAddressApi, onSuccess: () => router.refresh() });
};