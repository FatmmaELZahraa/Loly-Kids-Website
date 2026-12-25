import api from '../../../axios/apiClient';
import type { CheckoutBody, Order } from '../checkout.types';

export type PlaceOrderBody = CheckoutBody & { deliveryNoticeAcknowledged: boolean };

export const placeOrderApi = async (body: PlaceOrderBody, idempotencyKey: string) => {
  const res = await api.post<Order>('checkout/orders', body, {
    headers: { 'Idempotency-Key': idempotencyKey },
  });
  return res.data;
};