'use client';
import { useQuery } from '@tanstack/react-query';
import { getAgeRangesApi } from '../api/get-age-ranges';
import { ageRangeKeys } from '../utils/age-ranges.keys';


export const useAgeRanges = () =>
  useQuery({
    queryKey: ageRangeKeys.all, // same key as the server
    queryFn: ({ signal }) => getAgeRangesApi({ signal }),
    staleTime: 60_000,
  });