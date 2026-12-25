// components/GuestFields.tsx
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import type { CheckoutValues } from '../schemas/schema';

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
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left font-serif">
      {fields.map(([name, label, type]) => (
        <label key={name} className={name === 'street' ? 'md:col-span-2' : ''}>
          <span className="block text-[10px] font-bold text-gray-400 mb-2 uppercase tracking-widest">{label}</span>
          <input type={type} {...register(`guest.${name}`)}
            className="w-full bg-gray-50 border border-gray-100 rounded-2xl px-5 py-3.5 focus:border-loly-pink outline-none text-sm" />
          {errors.guest?.[name] && <span className="text-xs text-red-500">{errors.guest[name]?.message}</span>}
        </label>
      ))}
    </div>
  );
}