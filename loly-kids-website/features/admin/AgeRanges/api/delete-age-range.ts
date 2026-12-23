import api from '../../../../axios/apiClient';

export const deleteAgeRangeApi = async (id: string) => {
  await api.delete(`admin/age-ranges/${id}`);
};