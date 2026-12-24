import api from '../../../../axios/apiClient';
import type { UpdateCategoryValues } from '../schemas/category';

export const updateCategoryApi = async ({
  id,
  body,
}: {
  id: string;
  body: UpdateCategoryValues;
}) => {
  const response = await api.put(`admin/categories/${id}`, body);
  return response.data;
};
