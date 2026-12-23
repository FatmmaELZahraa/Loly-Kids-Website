import api from '../../../axios/apiClient';
import type { ForgotPasswordRequest } from '../auth.types';

export const forgotPasswordApi = async (body: ForgotPasswordRequest) => {
  const res = await api.post('auth/forgot-password', body);
  return res.data;
};