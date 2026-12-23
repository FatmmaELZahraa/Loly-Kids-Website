import api from '../../../../axios/apiClient';
import type { UpdateAgeRangeValues } from '../schemas/age-range';

export const updateAgeRangeApi = async ({ id, body }: { id: string; body: UpdateAgeRangeValues }) => {
  const res = await api.put(`admin/age-ranges/${id}`, body);
  return res.data;
};