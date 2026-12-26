import api from '../../../../axios/apiClient';
import type { UpdateCategoryRequest } from '../categories.types';

export const updateCategoryApi = async ({
  id,
  body,
}: {
  id: string;
  body: UpdateCategoryRequest;
}) => {
  const response = await api.put(`admin/categories/${id}`, body);
  return response.data;
};
