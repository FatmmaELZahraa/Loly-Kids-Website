// to-body.ts
import { CreateProductBody } from '../products.types';
import type { ProductValues } from '../schemas/schema';

export function toBody({ isActive, variants, ...v }: ProductValues): CreateProductBody {
  return {
    ...v,
    description: v.description.trim() || null,
    depositPrice: v.isDepositRequired ? v.depositPrice : null,
    categoryIds: [...new Set([v.primaryCategoryId, ...v.categoryIds])].sort(),
    ageRangeIds: [...v.ageRangeIds].sort(),
    variants: variants.map(({ variantId, ...x }) => ({ ...x, id: variantId, size: x.size || null, color: x.color || null })),
  };
}