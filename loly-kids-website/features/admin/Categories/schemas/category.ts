import { z } from 'zod';

const baseSchema = z.object({
  sourceLanguage: z.enum(['ar', 'en']),
  nameAr: z.string().trim().nullable(),
  nameEn: z.string().trim().nullable(),
  slug: z
    .string()
    .trim()
    .min(1, 'Slug is required')
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      'Use lowercase letters, numbers, and single hyphens'
    ),
  parentCategoryId: z.string().nullable(),
  requiresSize: z.boolean(),
  requiresColor: z.boolean(),
});

const validateSourceName = (
  values: { sourceLanguage: 'ar' | 'en'; nameAr: string | null; nameEn: string | null },
  ctx: z.RefinementCtx
) => {
  const sourceName = values.sourceLanguage === 'ar' ? values.nameAr : values.nameEn;
  if (!sourceName?.trim()) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: [values.sourceLanguage === 'ar' ? 'nameAr' : 'nameEn'], message: 'Name is required' });
  }
};

export const createCategorySchema = baseSchema.superRefine(validateSourceName);

export const updateCategorySchema = baseSchema.extend({
  isActive: z.boolean(),
}).superRefine(validateSourceName);

export type CreateCategoryValues = z.infer<typeof createCategorySchema>;
export type UpdateCategoryValues = z.infer<typeof updateCategorySchema>;
