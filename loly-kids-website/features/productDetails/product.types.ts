export interface ProductImage {
  id: string;
  detailUrl: string;
  cardThumbnailUrl: string;
  width: number;
  height: number;
  sortOrder: number;
}

export interface ProductVideo {
  id: string;
  url: string;
  contentType: string;
  sizeBytes: number;
  durationSeconds: number;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: string | null;
  color: string | null;
  stockQuantity: number;
  isInStock: boolean;
  priceDelta: number;
  effectivePrice: number;
}

export interface ProductDetails {
  id: string;
  primaryCategoryId: string;
  name: string;
  description: string | null;
  basePrice: number;
  isDepositRequired: boolean;
  depositPrice: number | null;
  weightInGrams: number;
  requiresCustomDelivery: boolean;
  isInStock: boolean;
  categories: { id: string; name: string; slug: string }[];
  ageRanges: { id: string; name: string }[]; // check the shape, it was empty
  images: ProductImage[];
  videos: ProductVideo[];
  variants: ProductVariant[];
  createdAt: string;
}
