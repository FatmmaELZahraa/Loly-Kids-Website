// components/Field.tsx
import type { ComponentProps } from 'react';

export const inputClass = 'w-full bg-gray-50 rounded-2xl p-3 text-sm outline-none focus:ring-2 focus:ring-loly-sky';

export default function Field({ label, error, ...props }: ComponentProps<'input'> & { label: string; error?: string }) {
  return (
    <label className="block space-y-1">
      <span className="text-[10px] font-bold text-gray-400 uppercase px-2">{label}</span>
      <input className={inputClass} {...props} />
      {error && <span className="block text-xs text-red-500 px-2">{error}</span>}
    </label>
  );
}