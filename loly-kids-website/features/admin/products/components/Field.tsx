// components/Field.tsx
import type { ComponentProps } from 'react';
import { useTranslations } from 'next-intl';
import { translateMessage } from "../../../../i18n/translate-message";


export const inputClass = 'w-full bg-gray-50 rounded-2xl p-3 text-sm text-start outline-none focus:ring-2 focus:ring-loly-sky';

export default function Field({ label, error, ...props }: ComponentProps<'input'> & { label: string; error?: string }) {
  const t = useTranslations('AdminProducts');
  return (
    <label className="block space-y-1 text-start">
      <span className="text-[10px] font-bold text-gray-400 uppercase px-2">{label}</span>
      <input className={inputClass} {...props} />
      {error && <span className="block text-xs text-red-500 px-2">{translateMessage(error, "AdminProducts", t)}</span>}
    </label>
  );
}
