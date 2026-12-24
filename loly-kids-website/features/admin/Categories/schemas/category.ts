import { z } from 'zod';

const baseSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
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

export const createCategorySchema = baseSchema;

export const updateCategorySchema = baseSchema.extend({
  isActive: z.boolean(),
});

export type CreateCategoryValues = z.infer<typeof createCategorySchema>;
export type UpdateCategoryValues = z.infer<typeof updateCategorySchema>;
