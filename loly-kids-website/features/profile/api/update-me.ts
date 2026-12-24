import api from '../../../axios/apiClient';
export const updateMeApi = (body: { userId: string; fullName: string; gender: number; birthDate: string | null }) =>
  api.put('me', body);