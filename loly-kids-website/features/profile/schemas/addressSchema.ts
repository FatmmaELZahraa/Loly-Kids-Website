import {z} from "zod";

const required = z.string().trim().min(1, 'This field is required');
const phone = z.string().regex(/^(\+20|0)1[0125]\d{8}$/, 'Invalid phone number');

export const addressSchema = z.object({
  governorate: required,
  district: required,
  street: required,
  whatsAppPhone: phone,
  isDefault: z.boolean(),
});

export type AddressValues = z.infer<typeof addressSchema>;