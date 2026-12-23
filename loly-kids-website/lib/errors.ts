import { isAxiosError } from 'axios';

interface ApiErrorBody {
  title?: string;
  status?: number;
  detail?: string;
  code?: string;
  errors?: Record<string, string[]>;
}

const toCamelCase = (key: string) => key.charAt(0).toLowerCase() + key.slice(1);

export function toError(error: unknown) {
  const ax = isAxiosError<ApiErrorBody>(error) ? error : undefined;
  const data = ax?.response?.data;
  const status = ax?.response?.status ?? 0;
  const isNetwork = !!ax && !ax.response;
  const isGlobal = isNetwork || status === 429 || status >= 500;

  const fields: Record<string, string> = Object.fromEntries(
    Object.entries(data?.errors ?? {}).map(([key, messages]) => [
      toCamelCase(key),
      messages[0],
    ])
  );

  return {
    status,
    code: data?.code,
    isGlobal,
    fields,
    message: isNetwork
      ? 'Network error, check your connection'
      : (!isGlobal && (data?.detail || data?.title)) ||
        'Something went wrong, please try again',
  };
}