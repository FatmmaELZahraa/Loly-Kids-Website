// schema.ts
import { z } from 'zod';
import { AdminCategory } from '../../Categories/categories.types';

const num = z.number({ error: 'Enter a number' });

export const productSchema = (categories: AdminCategory[]) =>
  z
    .object({
      sourceLanguage: z.enum(['ar', 'en']),
      nameEn: z.string().trim().nullable(),
      nameAr: z.string().trim().nullable(),
      descriptionEn: z.string().trim().nullable(),
      descriptionAr: z.string().trim().nullable(),
      isActive: z.boolean(),
      primaryCategoryId: z.string().min(1, 'Select a category'),
      categoryIds: z.array(z.string()),
      ageRangeIds: z.array(z.string()),
      basePrice: num.positive('Must be greater than 0'),
      weightInGrams: num.int().positive('Must be greater than 0'),
      isDepositRequired: z.boolean(),
      depositPrice: num.positive().nullable(),
      requiresCustomDelivery: z.boolean(),
      variants: z
        .array(
          z.object({
            variantId: z.string().nullable(),
            sku: z.string().trim().min(1, 'SKU is required'),
            size: z.string().trim(),
            color: z.string().trim(),
            stockQuantity: num.int().min(0),
            priceDelta: num,
          })
        )
        .min(1, 'Add at least one variant'),
    })
    .superRefine((v, ctx) => {
      const add = (path: (string | number)[], message: string) =>
        ctx.addIssue({ code: 'custom', path, message });

      if (v.sourceLanguage === 'ar' && !v.nameAr?.trim()) {
        add(['nameAr'], 'Name is required');
      }
      if (v.sourceLanguage === 'en' && !v.nameEn?.trim()) {
        add(['nameEn'], 'Name is required');
      }

      if (v.isDepositRequired && v.depositPrice === null) add(['depositPrice'], 'Deposit price is required');

      const category = categories.find((c) => c.id === v.primaryCategoryId);
      v.variants.forEach((variant, i) => {
        if (category?.requiresSize && !variant.size) add(['variants', i, 'size'], 'Size is required');
        if (category?.requiresColor && !variant.color) add(['variants', i, 'color'], 'Color is required');
      });
    });

export type ProductValues = z.infer<ReturnType<typeof productSchema>>;
