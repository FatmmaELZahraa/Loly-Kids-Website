// hooks/useProductOptions.ts
'use client';
import { useQuery } from '@tanstack/react-query';
import { getAgeRangesApi } from '../../AgeRanges/api/get-age-ranges';
import { getAdminCategoriesApi } from '../../Categories/api/get-categories';


export const useProductOptions = () => ({
  categories: useQuery({ queryKey: ['categories'], queryFn: ({ signal }) => getAdminCategoriesApi({ signal }) }),
  ageRanges: useQuery({ queryKey: ['age-ranges'], queryFn: ({ signal }) => getAgeRangesApi({ signal }) }),
});