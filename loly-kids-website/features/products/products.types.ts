import { PublicAgeRange } from "../ageRangesCustomer/getAgeRanges.types";
import { Category } from "../categories/categories.types";
import { ProductFilters } from "./utils/filters";
import type { MultilingualProductFields } from '../productDetails/product.types';

// features/products/products.types.ts
export interface Product extends Partial<MultilingualProductFields> {
  id: string;
  primaryCategoryId: string;
  name: string;
  basePrice: number;
  minEffectivePrice: number;
  maxEffectivePrice: number;
  isDepositRequired: boolean;
  depositPrice: number | null;
  isInStock: boolean;
  primaryImageCardUrl: string | null;
  createdAt: string;
}

export interface ProductsResponse {
  items: Product[];
  page: number;
  pageSize: number;
  totalCount: number;
}


export type productsView={
  products:ProductsResponse,
  categories:Category[]
  ageRanges:PublicAgeRange[],
  filters:ProductFilters,
  highestPrice:number
}
