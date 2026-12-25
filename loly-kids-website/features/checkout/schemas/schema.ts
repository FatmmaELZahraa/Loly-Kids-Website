// schema.ts
import { z } from 'zod';

const phone = /^(\+20|0)1[0125]\d{8}$/;

export const checkoutSchema = (isGuest: boolean, needsNotice: boolean) =>
  z
    .object({
      paymentMethodId: z.string(),
      addressId: z.string(),
      deliveryNoticeAcknowledged: z.boolean(),
      guest: z.object({
        fullName: z.string().trim(),
        phone: z.string().trim(),
        email: z.string().trim(),
        governorate: z.string().trim(),
        district: z.string().trim(),
        street: z.string().trim(),
        whatsAppPhone: z.string().trim(),
      }),
    })
    .superRefine((v, ctx) => {
      const add = (path: string[], message: string) => ctx.addIssue({ code: 'custom', path, message });

      if (needsNotice && !v.deliveryNoticeAcknowledged)
        add(['deliveryNoticeAcknowledged'], 'Please confirm the delivery notice');
      if (!isGuest) return;

      const g = v.guest;
      (['fullName', 'governorate', 'district', 'street'] as const).forEach((key) => {
        if (!g[key]) add(['guest', key], 'This field is required');
      });
      if (!phone.test(g.phone)) add(['guest', 'phone'], 'Invalid phone number');
      if (g.whatsAppPhone && !phone.test(g.whatsAppPhone)) add(['guest', 'whatsAppPhone'], 'Invalid phone number');
      if (g.email && !z.string().email().safeParse(g.email).success) add(['guest', 'email'], 'Invalid email address');
    });

export type CheckoutValues = z.infer<ReturnType<typeof checkoutSchema>>;