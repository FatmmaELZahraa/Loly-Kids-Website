import api from '../../../axios/apiClient';
export const changeEmailApi = (body: { userId: string; currentPassword: string; newEmail: string }) =>
  api.post('me/email', body);