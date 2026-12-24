'use client';

import { useQuery } from '@tanstack/react-query';
import { categoryKeys } from '../utils/categories.keys';
import { getAdminCategoriesApi } from '../api/get-categories';

export const useCategories = () =>
  useQuery({
    queryKey: categoryKeys.all,
    queryFn: ({ signal }) => getAdminCategoriesApi({ signal }),
    staleTime: 60_000,
  });
