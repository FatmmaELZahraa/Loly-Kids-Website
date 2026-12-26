// api/preview.ts
import api from '../../../axios/apiClient';
import type { CheckoutBody, CheckoutPreview } from '../checkout.types';

export const previewCheckoutApi = async (body: CheckoutBody, signal?: AbortSignal) =>{
 const res= await api.post<CheckoutPreview>('checkout/preview', body, { signal })
 console.log("prev",res)
 return res

}
