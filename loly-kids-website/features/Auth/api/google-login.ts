import api from '../../../axios/apiClient';
import type { GoogleLoginRequest, LoginResponse } from '../auth.types';

export const googleLoginApi = async (body: GoogleLoginRequest) => {
  const res = await api.post<LoginResponse>('auth/google', body);
  return res.data;
};