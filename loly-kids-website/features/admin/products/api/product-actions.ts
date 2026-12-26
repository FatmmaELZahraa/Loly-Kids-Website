// product-actions.ts
import api from '../../../../axios/apiClient';
import { ProductDetails } from '../../../productDetails/product.types';
import type { AdminProductDetails, UpdateProductRequest } from '../products.types';

const url = (id: string) => `admin/products/${id}`;

export const getAdminProductApi = async (id: string, signal?: AbortSignal) =>
  (await api.get<AdminProductDetails & { isActive: boolean }>(url(id), { signal })).data;

export const updateProductApi = (id: string, body: UpdateProductRequest) => api.put(url(id), body);
export const deleteProductApi = (id: string) => api.delete(url(id));
export const setPublicationApi = (id: string, isActive: boolean) => api.put(`${url(id)}/publication`, { isActive });
export const updateStockApi = (id: string, variantId: string, stockQuantity: number) =>
  api.put(`${url(id)}/stock`, { variantId, stockQuantity });

export const uploadImageApi = (id: string, file: File, sortOrder: number) => {
  const form = new FormData();
  form.append('file', file);
  form.append('sortOrder', String(sortOrder));
  return api.post(`${url(id)}/images`, form, { headers: { 'Content-Type': 'multipart/form-data' } });
};
export const deleteImageApi = (id: string, imageId: string) => api.delete(`${url(id)}/images/${imageId}`);
