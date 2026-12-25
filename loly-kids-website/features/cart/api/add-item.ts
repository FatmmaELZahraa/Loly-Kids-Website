import api from '../../../axios/apiClient';
import type { AddCartItemBody } from '../cart.types';

export const addCartItemApi = (body: AddCartItemBody) => api.post('cart/items', body);