// features/products/api/get-age-ranges.ts
import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import { PublicAgeRange } from '../getAgeRanges.types';

export const getAgeRangesApi = async (
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}
) => {
  const res = await client.get<PublicAgeRange[]>('age-ranges', { signal });
  return res.data;
};