
'use client';
import MuiPagination from '@mui/material/Pagination';
import { useLocale } from 'next-intl';
export default function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  const locale = useLocale();
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center mt-10">
      <MuiPagination count={totalPages} page={page} onChange={(_, value) => onChange(value)} color="primary" shape="rounded" dir={locale === 'ar' ? 'rtl' : 'ltr'} />
    </div>
  );
}
