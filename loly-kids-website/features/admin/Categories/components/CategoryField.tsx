import type { ComponentProps } from 'react';
import { useTranslations } from 'next-intl';
import { translateMessage } from "../../../../i18n/translate-message";


export const inputClass =
  'w-full rounded-2xl bg-gray-50 p-3 text-start text-sm text-gray-800 outline-none focus:ring-2 focus:ring-loly-sky';

type CategoryFieldProps = ComponentProps<'input'> & {
  label: string;
  error?: string;
};

export default function CategoryField({
  label,
  error,
  ...props
}: CategoryFieldProps) {
  const t = useTranslations('AdminCategories');
  return (
    <label className="block space-y-1">
      <span className="px-2 text-start text-[10px] font-bold uppercase text-gray-400">
        {label}
      </span>

      <input className={inputClass} {...props} />

      {error && (
        <span className="block px-2 text-xs text-red-500">
          {translateMessage(error, "AdminCategories", t)}
        </span>
      )}
    </label>
  );
}
