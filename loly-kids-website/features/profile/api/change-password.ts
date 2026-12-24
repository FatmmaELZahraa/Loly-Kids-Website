import api from '../../../axios/apiClient';
export const changePasswordApi = (body: { userId: string; currentPassword: string; newPassword: string }) =>
  api.post('me/change-password', body);