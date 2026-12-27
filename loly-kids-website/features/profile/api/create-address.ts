import api from '../../../axios/apiClient';
import type { Address, AddressBody } from '../profile.types';

export async function createAddressApi(body: AddressBody): Promise<Address> {
  const response = await api.post<Address>('me/addresses', body);
  return response.data;
}
