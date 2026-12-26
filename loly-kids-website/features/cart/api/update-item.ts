import api from '../../../axios/apiClient';

export const updateCartItemApi = ({ id, quantity }: { id: string; quantity: number }) =>
  api.put(`cart/items/${id}`, { quantity });