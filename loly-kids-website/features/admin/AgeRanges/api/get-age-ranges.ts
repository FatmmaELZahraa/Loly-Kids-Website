// api/get-age-ranges.ts
import type { AxiosInstance } from 'axios';
import api from '../../../../axios/apiClient';
import type { AgeRange } from '../age-ranges.types';

export const getAgeRangesApi = async ({
  client = api,
  signal,
}: { client?: AxiosInstance; signal?: AbortSignal } = {}) => {
  const res = await client.get<AgeRange[]>('admin/age-ranges', { signal });
  return res.data;
};