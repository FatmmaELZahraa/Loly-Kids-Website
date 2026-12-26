import api from '../../../../axios/apiClient';
import type { CreateCategoryRequest } from '../categories.types';

export const createCategoryApi = async (body: CreateCategoryRequest) => {
  const response = await api.post('admin/categories', body);
  return response.data;
};
