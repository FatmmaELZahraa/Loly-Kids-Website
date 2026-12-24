import { ProductImage } from "../../productDetails/product.types";

// features/admin/products/products.types.ts
export interface AdminProduct {
  id: string;
  primaryCategoryId: string;
  name: string;
  basePrice: number;
  isActive: boolean;
  variantCount: number;
  totalStock: number;
  primaryImageCardUrl?: string | null;
}

export interface AdminProductsResponse {
  items: AdminProduct[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface CreateProductBody {
  primaryCategoryId: string;
  name: string;
  description: string | null;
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

export interface AdminProductDetails {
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