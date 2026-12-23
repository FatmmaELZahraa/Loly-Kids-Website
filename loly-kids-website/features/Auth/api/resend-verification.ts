import api from '../../../axios/apiClient';
import type { ResendVerificationRequest } from '../auth.types';

export const resendVerificationApi = async (body: ResendVerificationRequest) => {
  const res = await api.post('auth/resend-verification', body);
  return res.data;
};