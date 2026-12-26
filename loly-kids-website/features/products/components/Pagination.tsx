
import { useTranslations } from 'next-intl';
export default function Pagination({ page, totalPages, onChange }: { page: number; totalPages: number; onChange: (page: number) => void }) {
  const t = useTranslations("Products");
  if (totalPages <= 1) return null;

  return (
    <div className="flex justify-center items-center gap-4 mt-10">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} className="px-4 py-2 rounded-xl border disabled:opacity-40">{t("previous")}</button>
      <span className="text-sm">{page} / {totalPages}</span>
      <button type="button" disabled={page >= totalPages} onClick={() => onChange(page + 1)} className="px-4 py-2 rounded-xl border disabled:opacity-40">{t("next")}</button>
    </div>
  );
}