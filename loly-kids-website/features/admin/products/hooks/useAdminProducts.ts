// hooks/useAdminProducts.ts
'use client';
import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { getAdminProductsApi } from '../api/get-products';
import { adminProductKeys } from '../utils/products.keys';

export const useAdminProducts = (page: number) =>
  useQuery({
    queryKey: adminProductKeys.list(page),
    queryFn: ({ signal }) => getAdminProductsApi(page, { signal }),
    placeholderData: keepPreviousData,
    staleTime: 60_000,
  });