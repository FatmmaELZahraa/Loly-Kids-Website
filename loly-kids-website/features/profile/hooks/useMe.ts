// hooks/useMe.ts
'use client';
import { useQuery } from '@tanstack/react-query';
import { profileKeys } from '../utils/profile.keys';
import { getMe } from '../api/getMe';

export const useMe = () =>
  useQuery({
    queryKey: profileKeys.me,
    queryFn: ({ signal }) => getMe({ signal }),
    staleTime: 60_000,
  });