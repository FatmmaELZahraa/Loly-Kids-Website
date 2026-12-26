import type { CreateCategoryRequest, UpdateCategoryRequest } from '../categories.types';
import type { CreateCategoryValues, UpdateCategoryValues } from '../schemas/category';

function commonBody(values: CreateCategoryValues) {
  const sourceLanguage = values.sourceLanguage;
  const nameAr = values.nameAr?.trim() || null;
  const nameEn = values.nameEn?.trim() || null;
  const shared = {
    sourceLanguage,
    name: sourceLanguage === 'ar' ? nameAr ?? '' : nameEn ?? '',
    slug: values.slug.trim(),
    parentCategoryId: values.parentCategoryId,
    requiresSize: values.requiresSize,
    requiresColor: values.requiresColor,
  };

  return sourceLanguage === 'ar'
    ? { ...shared, nameEn }
    : { ...shared, nameAr };
}

export function toCreateCategoryBody(values: CreateCategoryValues): CreateCategoryRequest {
  return commonBody(values);
}

export function toUpdateCategoryBody(values: UpdateCategoryValues): UpdateCategoryRequest {
  return { ...commonBody(values), isActive: values.isActive };
}
