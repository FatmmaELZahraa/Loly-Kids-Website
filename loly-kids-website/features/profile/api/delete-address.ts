import api from '../../../axios/apiClient';
export const deleteAddressApi = (id: string) => api.delete(`me/addresses/${id}`);