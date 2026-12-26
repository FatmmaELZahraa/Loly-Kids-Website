// hooks/useCheckoutPreview.ts
'use client';
import { useEffect, useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { previewCheckoutApi } from '../api/preview';
import type { CheckoutBody } from '../checkout.types';

export function useCheckoutPreview(body: CheckoutBody | null, cartVersion: string) {
  // wait until the user stops typing
  const json = body ? JSON.stringify(body) : '';
  const [debounced, setDebounced] = useState(json);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(json), 600);
    return () => clearTimeout(timer);
  }, [json]);

  return useQuery({
    queryKey: ['checkout-preview', debounced, cartVersion],
    queryFn: ({ signal }) => previewCheckoutApi(JSON.parse(debounced), signal),
    
    enabled: !!debounced,
    retry: false,
  });
}