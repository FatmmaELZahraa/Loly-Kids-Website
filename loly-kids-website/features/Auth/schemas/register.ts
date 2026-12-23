import { z } from 'zod';
import type { RegisterRequest } from '../auth.types';

export const registerSchema: z.ZodType<RegisterRequest, RegisterRequest> = z.object({
  fullName: z.string().trim().min(3, 'Name must be at least 3 characters'),
  email: z.string().trim().email('Invalid email address'),
  phone: z.string().regex(/^01[0125]\d{8}$/, 'Invalid phone number'),
  password: z
  .string()
  .min(10, 'Password must be at least 8 characters')
  .max(128, 'Password must be at most 128 characters'),
countryCode: z.string().regex(/^[A-Z]{2}$/, 'Select a country'),
  gender: z.number().int().min(0).max(1),
  birthDate: z
    .string()
    .min(1, 'Birth date is required')
    .refine((d) => d <= new Date().toLocaleDateString('en-CA'), 'Date cannot be in the future'),
});