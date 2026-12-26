'use client';
import { useSearchParams } from 'next/navigation';
import { usePathname, useRouter } from '../../../i18n/navigation';
import { parseFilters } from '../utils/filters';

export function useProductFilters() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const filters = parseFilters((key) => params.get(key));

  const setFilters = (updates: Record<string, string | undefined>) => {
    const next = new URLSearchParams(params);
    Object.entries(updates).forEach(([key, value]) =>
      value ? next.set(key, value) : next.delete(key)
    );
    if (!('page' in updates)) next.delete('page');
    router.push(`${pathname}?${next}`, { scroll: false });
  };

  const setFilter = (key: string, value?: string) => setFilters({ [key]: value });

  return { filters, setFilter, setFilters };
}
