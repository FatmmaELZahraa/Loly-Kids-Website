import api from '../../../../axios/apiClient';
import type { CreateAgeRangeValues } from '../schemas/age-range';

export const createAgeRangeApi = async (body: CreateAgeRangeValues) => {
  const res = await api.post('admin/age-ranges', body);
  return res.data;
};