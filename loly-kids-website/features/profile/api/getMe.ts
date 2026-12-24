import { isAxiosError, type AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import type { CurrentUser } from '../profile.types';

export async function getMe({ client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}) {
  try {
    const res = await client.get<CurrentUser>('me', { signal });
    return res.data;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) return null;
    throw error;
  }
}