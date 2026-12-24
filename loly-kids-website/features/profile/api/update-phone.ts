import api from '../../../axios/apiClient';
export const updatePhoneApi = (body: { userId: string; currentPassword: string | null; phone: string; countryCode: string | null }) =>
  api.put('me/phone', body);