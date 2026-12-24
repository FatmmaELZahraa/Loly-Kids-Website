import api from '../../../../axios/apiClient';

export const deleteCategoryApi = async (id: string) => {
  await api.delete(`admin/categories/${id}`);
};
