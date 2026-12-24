import type { ComponentProps } from 'react';

export default function TextField({ label, error, ...props }: ComponentProps<'input'> & { label: string; error?: string }) {
  return (
    <label className="block space-y-1">
      <span className="text-sm font-semibold text-gray-600">{label}</span>
      <input {...props} className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 text-sm outline-none focus:border-loly-sky" />
      {error && <span className="block text-sm text-red-500">{error}</span>}
    </label>
  );
}