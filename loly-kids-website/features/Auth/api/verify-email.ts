import api from '../../../axios/apiClient';
import type { VerifyEmailRequest } from '../auth.types';

export const verifyEmailApi = async (body: VerifyEmailRequest) => {
  const res = await api.post('auth/verify-email', body);
  return res.data;
};