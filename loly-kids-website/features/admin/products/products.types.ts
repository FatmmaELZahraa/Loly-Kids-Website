import type { MultilingualProductFields, ProductImage, ProductLanguage } from "../../productDetails/product.types";

// features/admin/products/products.types.ts
export interface AdminProduct extends Partial<MultilingualProductFields> {
  id: string;
  primaryCategoryId: string;
  name: string;
  basePrice: number;
  isActive: boolean;
  variantCount: number;
  totalStock: number;
  primaryImageCardUrl?: string | null;
  nameAr:string;
  nameEn:string;
}

export interface AdminProductsResponse {
  items: AdminProduct[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface CreateProductBody {
  sourceLanguage: ProductLanguage;
  name: string;
  description: string | null;
  nameEn?: string | null;
  nameAr?: string | null;
  descriptionEn?: string | null;
  descriptionAr?: string | null;
  primaryCategoryId: string;
  basePrice: number;
  isDepositRequired: boolean;
  depositPrice: number | null;
  weightInGrams: number;
  requiresCustomDelivery: boolean;
  categoryIds: string[];
  ageRangeIds: string[];
  variants: {
    id?: string | null;
    sku: string;
    size: string | null;
    color: string | null;
    stockQuantity: number; 
    priceDelta: number }[];
}

export type CreateProductRequest = CreateProductBody;
export type UpdateProductRequest = CreateProductBody;
export interface AdminProductVariant {
  id: string;
  sku: string;
  size: string | null;
  color: string | null;
  stockQuantity: number;
  priceDelta: number;
  effectivePrice: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdminProductVideo {
  id: string;
  url: string;
  contentType: string;
  durationSeconds: number;
  sizeBytes: number;
  sortOrder: number;
  createdAt: string;
}

export interface AdminProductDetails extends MultilingualProductFields {
  id: string;
  name: string;
  description: string | null;
  primaryCategoryId: string;
  categoryIds: string[];
  ageRangeIds: string[];
  basePrice: number;
  depositPrice: number | null;
  isActive: boolean;
  isDepositRequired: boolean;
  requiresCustomDelivery: boolean;
  deletedAt: string | null;
  images: ProductImage[];
  videos: AdminProductVideo[];
  variants: AdminProductVariant[];
  createdAt: string;
  updatedAt: string;
  weightInGrams:number
}
