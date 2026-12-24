'use client';
import { useQuery } from '@tanstack/react-query';
import { getAdminProductApi } from '../api/product-actions';
import { useProductOptions } from './useProductOptions';

export const useAdminProductOptionsAndProduct = (id?: string) => ({
  ...useProductOptions(),
  product: useQuery({
    queryKey: ['admin', 'products', 'detail', id],
    queryFn: ({ signal }) => getAdminProductApi(id!, signal),
    enabled: !!id,
    gcTime: 0, // always load fresh data for editing
  }),
});