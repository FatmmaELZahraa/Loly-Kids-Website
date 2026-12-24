import api from '../../../axios/apiClient';
import type { AddressBody } from '../profile.types';
export const createAddressApi = (body: AddressBody) => api.post('me/addresses', body);