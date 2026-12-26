// api/create-product.ts
import api from '../../../../axios/apiClient';
import type { CreateProductRequest } from '../products.types';

export const createProductApi = async (body: CreateProductRequest) =>
  (await api.post('admin/products', body)).data;
