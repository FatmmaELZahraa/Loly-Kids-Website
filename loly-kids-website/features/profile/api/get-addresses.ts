// api/get-addresses.ts
import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import type { Address } from '../profile.types';

export async function getAddresses({ client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}) {
  const res = await client.get<Address[]>('me/addresses', { signal });
  return res.data;
}