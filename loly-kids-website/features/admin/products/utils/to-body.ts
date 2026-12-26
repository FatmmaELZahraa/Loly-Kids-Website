// to-body.ts
import { CreateProductBody } from '../products.types';
import type { ProductValues } from '../schemas/schema';

export function toBody(values: ProductValues): CreateProductBody {
  const {
    variants,
    sourceLanguage,
    nameAr,
    nameEn,
    descriptionAr,
    descriptionEn,
  } = values;

  const shared = {
    sourceLanguage,
    primaryCategoryId: values.primaryCategoryId,
    basePrice: values.basePrice,
    isDepositRequired: values.isDepositRequired,
    depositPrice: values.isDepositRequired ? values.depositPrice : null,
    weightInGrams: values.weightInGrams,
    requiresCustomDelivery: values.requiresCustomDelivery,
    categoryIds: [...new Set([values.primaryCategoryId, ...values.categoryIds])].sort(),
    ageRangeIds: [...values.ageRangeIds].sort(),
    variants: variants.map(({ variantId, ...variant }) => ({
      ...variant,
      id: variantId,
      size: variant.size || null,
      color: variant.color || null,
    })),
  };

  if (sourceLanguage === 'en') {
    return {
      ...shared,
      name: nameEn?.trim() ?? '',
      description: descriptionEn?.trim() || null,
      nameAr: nameAr?.trim() || null,
      descriptionAr: descriptionAr?.trim() || null,
    };
  }

  return {
    ...shared,
    name: nameAr?.trim() ?? '',
    description: descriptionAr?.trim() || null,
    nameEn: nameEn?.trim() || null,
    descriptionEn: descriptionEn?.trim() || null,
  };
}
