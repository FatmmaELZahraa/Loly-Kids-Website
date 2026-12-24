// api/create-product.ts
import api from '../../../../axios/apiClient';
import type { CreateProductBody } from '../products.types';

export const createProductApi = async (body: CreateProductBody) =>
  (await api.post('admin/products', body)).data;