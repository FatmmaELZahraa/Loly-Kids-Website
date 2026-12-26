'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useRouter } from '../../../i18n/navigation';
import { logOutApi } from '../api/logOut';
import { cartKeys } from '../../cart/utils/cart.keys';

export const useLogout = () => {
  const router = useRouter();
  const queryClient=useQueryClient()
  return useMutation({
    mutationFn: logOutApi,
    meta: { inlineError: true },
    onSuccess: () => {
        router.replace('/');
        router.refresh();
         queryClient.invalidateQueries({ queryKey: cartKeys.all })
        
      
    },
  });
};
