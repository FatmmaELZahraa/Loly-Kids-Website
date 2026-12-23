import { z } from 'zod';

export const loginSchema = z.object({
  identifier: z
    .string()
    .trim()
    .refine(
      (v) => z.string().email().safeParse(v).success || /^\+?\d{8,15}$/.test(v),
      'Enter a valid email or phone number'
    ),
  password: z.string().min(1, 'Password is required'),
});

export type LoginValues = z.infer<typeof loginSchema>;