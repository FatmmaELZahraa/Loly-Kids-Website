// hooks/useAddresses.ts
'use client';
import { useQuery } from '@tanstack/react-query';
import { getAddresses } from '../api/get-addresses';
import { profileKeys } from '../utils/profile.keys';

export const useAddresses = () =>
  useQuery({
    queryKey: profileKeys.addresses,
    queryFn: ({ signal }) => getAddresses({ signal }),
    staleTime: 60_000,
  });