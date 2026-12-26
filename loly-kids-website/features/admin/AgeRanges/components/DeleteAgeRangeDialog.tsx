'use client';


import { useTranslations } from 'next-intl';
import { useDeleteAgeRange } from '../hooks/useDeleteAgeRange';
import type { AgeRange } from '../age-ranges.types';

export default function DeleteAgeRangeDialog({ range, onClose }: { range: AgeRange; onClose: () => void }) {
  const t = useTranslations("AdminAgeRanges");
  const mutation = useDeleteAgeRange();

  const remove = async () => {
    try { await mutation.mutateAsync(range.id); onClose(); } catch { /* the mutation cache displays the request error */ }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="alertdialog" aria-modal="true" aria-labelledby="delete-age-range-title" className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl">
        <h2 id="delete-age-range-title" className="font-serif text-xl font-bold text-gray-800">{t("confirmDeleteTitle")}</h2>
        <p className="mt-2 text-sm leading-6 text-gray-500">{t("thisWillPermanentlyDelete")}<strong className="text-gray-700">{range.name}</strong>.</p>
        <div className="mt-7 flex gap-3">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50">{t("cancel")}</button>
          <button type="button" onClick={() => void remove()} disabled={mutation.isPending} className="flex-1 rounded-xl bg-red-500 py-3 font-bold text-white transition hover:bg-red-600 disabled:opacity-60">{mutation.isPending ? t("deleting") : t("deleteRange")}</button>
        </div>
      </section>
    </div>
  );
}
