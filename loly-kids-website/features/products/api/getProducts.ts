// features/products/api/get-products.ts
import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import type { ProductsResponse } from '../products.types';
import { ProductFilters } from '../utils/filters';

export const getProductsApi = async (
  filters: ProductFilters,
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}
) => {
  const res = await client.get<ProductsResponse>('products', { params: filters, signal });
  return res.data;
};