// api/get-payment-methods.ts
import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import type { PaymentMethod } from '../checkout.types';

export const getPaymentMethodsApi = async (client: AxiosInstance = api) =>
  (await client.get<PaymentMethod[]>('payment-methods')).data;