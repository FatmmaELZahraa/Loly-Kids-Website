import { z } from 'zod';

const months = z
  .number({ error: 'Enter a number' })
  .int('Must be a whole number')
  .min(0, 'Cannot be negative');

const baseSchema = z.object({
  name: z.string().trim().min(1, 'Name is required'),
  minimumMonths: months,
  maximumMonths: months,
});

const validRange = (v: { minimumMonths: number; maximumMonths: number }) =>
  v.maximumMonths >= v.minimumMonths;

const rangeError = {
  path: ['maximumMonths'],
  message: 'Maximum must be greater than or equal to minimum',
};

export const createAgeRangeSchema = baseSchema.refine(validRange, rangeError);

export const updateAgeRangeSchema = baseSchema
  .extend({ isActive: z.boolean() })
  .refine(validRange, rangeError);

export type CreateAgeRangeValues = z.infer<typeof createAgeRangeSchema>;
export type UpdateAgeRangeValues = z.infer<typeof updateAgeRangeSchema>;