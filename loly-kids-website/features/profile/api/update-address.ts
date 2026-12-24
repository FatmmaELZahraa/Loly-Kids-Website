import api from '../../../axios/apiClient';
import type { AddressBody } from '../profile.types';
export const updateAddressApi = (body: AddressBody & { addressId: string }) =>
  api.put(`me/addresses/${body.addressId}`, body);