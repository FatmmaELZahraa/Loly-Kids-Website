// schema.ts
import { z } from 'zod';
import { AdminCategory } from '../../Categories/categories.types';

const num = z.number({ error: 'Enter a number' });

export const productSchema = (categories: AdminCategory[]) =>
  z
    .object({
      name: z.string().trim().min(1, 'Name is required'),
      description: z.string(),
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

      if (v.isDepositRequired && v.depositPrice === null) add(['depositPrice'], 'Deposit price is required');

      const category = categories.find((c) => c.id === v.primaryCategoryId);
      v.variants.forEach((variant, i) => {
        if (category?.requiresSize && !variant.size) add(['variants', i, 'size'], 'Size is required');
        if (category?.requiresColor && !variant.color) add(['variants', i, 'color'], 'Color is required');
      });
    });

export type ProductValues = z.infer<ReturnType<typeof productSchema>>;