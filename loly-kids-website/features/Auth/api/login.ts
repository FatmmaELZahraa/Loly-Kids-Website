import api from '../../../axios/apiClient';
import type { LoginRequest, LoginResponse } from '../auth.types';

export const loginApi = async (body: LoginRequest) => {
  const res = await api.post<LoginResponse>('auth/login', body);
  return res.data;
};