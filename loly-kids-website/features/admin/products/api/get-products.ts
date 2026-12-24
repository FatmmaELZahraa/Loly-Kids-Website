// api/get-products.ts
import type { AxiosInstance } from 'axios';
import api from '../../../../axios/apiClient';
import type { AdminProductsResponse } from '../products.types';

export const getAdminProductsApi = async (
  page: number,
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}
) => {
  const res = await client.get<AdminProductsResponse>('admin/products', {
    params: { page, pageSize: 20, includeDeleted: false },
    signal,
  });
  return res.data;
};