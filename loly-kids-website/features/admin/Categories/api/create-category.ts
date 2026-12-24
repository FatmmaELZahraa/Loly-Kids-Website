import api from '../../../../axios/apiClient';
import type { CreateCategoryValues } from '../schemas/category';

export const createCategoryApi = async (body: CreateCategoryValues) => {
  const response = await api.post('admin/categories', body);
  return response.data;
};
