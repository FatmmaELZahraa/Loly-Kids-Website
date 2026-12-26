// hooks/usePaymentMethods.ts
'use client';
import { useQuery } from '@tanstack/react-query';
import { getPaymentMethodsApi } from '../api/get-payment-methods';

export const usePaymentMethods = () =>
  useQuery({ queryKey: ['payment-methods'], queryFn: () => getPaymentMethodsApi(), staleTime: 5 * 60_000 });