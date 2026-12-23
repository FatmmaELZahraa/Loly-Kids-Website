import { z } from 'zod';
import { loginSchema } from './login';

export const forgotPasswordSchema = z.object({
  identifier: loginSchema.shape.identifier,
});

export type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;