import { z } from 'zod';
import { CurrentUser } from '../profile.types';

export const settingsSchema = (user: CurrentUser) =>
  z
    .object({
      fullName: z.string().trim().min(1, 'Name is required'),
      phone: z.string().trim(),
      newEmail: z.string().trim().email('Invalid email address'),
      newPassword: z.string(),
      currentPassword: z.string(),
    })
    .superRefine((v, ctx) => {
      const add = (path: string, message: string) =>
        ctx.addIssue({ code: 'custom', path: [path], message });

      if (v.phone !== (user.phone ?? '') && !/^(\+20|0)1[0125]\d{8}$/.test(v.phone))
        add('phone', 'Invalid phone number');
      if (v.newPassword && v.newPassword.length < 10)
        add('newPassword', 'At least 10 characters');
      if ((v.newPassword || v.newEmail !== user.email) && !v.currentPassword)
        add('currentPassword', 'Current password is required');
    });

export type SettingsValues = z.infer<ReturnType<typeof settingsSchema>>;