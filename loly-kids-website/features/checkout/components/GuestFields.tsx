// components/GuestFields.tsx
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import type { CheckoutValues } from '../schemas/schema';
import { translateMessage } from "../../../i18n/translate-message";


const fields = [
  ['fullName', 'Full Name', 'text'],
  ['phone', 'Phone', 'tel'],
  ['email', 'Email (optional)', 'email'],
  ['whatsAppPhone', 'WhatsApp (optional)', 'tel'],
  ['governorate', 'Governorate', 'text'],
  ['district', 'District', 'text'],
  ['street', 'Street, Building, Apartment', 'text'],
] as const;

export default function GuestFields({ register, errors }: {
  register: UseFormRegister<CheckoutValues>;
  errors: FieldErrors<CheckoutValues>;
}) {
  const t = useTranslations('Checkout');
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-start font-serif">
      {fields.map(([name, label, type]) => (
        <label key={name} className={name === 'street' ? 'md:col-span-2' : ''}>
          <span className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">{translateMessage(label, "Checkout", t)}</span>
          <input type={type} {...register(`guest.${name}`)}
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink outline-none text-sm" />
          {errors.guest?.[name] && <span className="text-xs text-red-500">{translateMessage(errors.guest[name]?.message ?? '', "Checkout", t)}</span>}
        </label>
      ))}
    </div>
  );
}
