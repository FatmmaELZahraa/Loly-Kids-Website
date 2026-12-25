import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import type { Cart } from '../cart.types';

export const getCartApi = async ({ client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}) =>
  (await client.get<Cart>('cart', { signal })).data;