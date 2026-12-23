import api from '../../../axios/apiClient';
import type { RegisterRequest, RegisterResponse } from '../auth.types';

 export const  registerApi=async (body: RegisterRequest) => {
    const res = await api.post<RegisterResponse>('auth/register', body);
    return res.data;
  }
