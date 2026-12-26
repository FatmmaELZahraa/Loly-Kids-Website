import api from '../../../axios/apiClient';

export const removeCartItemApi = (id: string) => api.delete(`cart/items/${id}`);