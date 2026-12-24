import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import { ProductDetails } from '../product.types';

export const getProductApi = async (id: string, client: AxiosInstance = api) => {
  const res = await client.get<ProductDetails>(`products/${id}`);
  return res.data;
};