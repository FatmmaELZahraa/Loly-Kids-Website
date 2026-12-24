import api from '../../../axios/apiClient';
export const setDefaultAddressApi = (id: string) => api.put(`me/addresses/${id}/default`);