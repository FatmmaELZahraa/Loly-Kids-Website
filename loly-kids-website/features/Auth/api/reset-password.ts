import api from '../../../axios/apiClient';
import type { ResetPasswordRequest } from '../auth.types';

export const resetPasswordApi = async (body: ResetPasswordRequest) => {
  const res = await api.post('auth/reset-password', body);
  return res.data;
};