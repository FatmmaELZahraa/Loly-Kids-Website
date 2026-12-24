// features/products/api/get-categories.ts
import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import { Category } from '../categories.types';

export const getCategoriesApi = async (
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}
) => {
  const res = await client.get<Category[]>('categories', { signal });
  return res.data;
};