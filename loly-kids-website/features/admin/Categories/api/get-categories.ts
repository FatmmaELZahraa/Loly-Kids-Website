import type { AxiosInstance } from 'axios';
import api from '../../../../axios/apiClient';
import { AdminCategory } from '../categories.types';

export const getAdminCategoriesApi = async ({ client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}) => {
  const res = await client.get<AdminCategory[]>('admin/categories', { signal });
  return res.data;
};
