'use client';


import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useAgeRanges } from '../hooks/useGetAgeRanges';
import type { AgeRange } from '../age-ranges.types';
import AgeRangeFormDialog from './AgeRangeFormDialog';
import DeleteAgeRangeDialog from './DeleteAgeRangeDialog';
import AgeRangesContent from './AgeRangesContent';

function formatDate(value: string) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? '—' : date.toLocaleDateString();
}

export default function AgeRangesClient() {
  const t = useTranslations("AdminAgeRanges");
  const query = useAgeRanges();
  const [search, setSearch] = useState('');
  const [formRange, setFormRange] = useState<AgeRange | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [deleteRange, setDeleteRange] = useState<AgeRange | null>(null);

  const ranges = useMemo(() => (query.data ?? []).filter((range) => range.name.toLowerCase().includes(search.toLowerCase())), [query.data, search]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <main className="mx-auto max-w-7xl px-4 py-10 text-start md:px-6">
        <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-3xl font-bold text-gray-800">{t("ageRanges")}</h1>
            <p className="text-sm text-gray-400">{t("description")}</p>
          </div>
          <button onClick={() => setIsCreateOpen(true)} className="flex w-full items-center justify-center gap-2 rounded-2xl bg-loly-sky px-6 py-3.5 text-sm font-bold text-white shadow-lg transition-all hover:bg-gray-800 active:scale-95 sm:w-auto">
            <Plus size={18} /> {t("addAgeRange2")}</button>
        </header>

        <div className="mb-8 rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="relative max-w-xl">
            <FaSearch className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="search" value={search} onChange={(event) => setSearch(event.target.value)} placeholder={t("searchPlaceholder")} className="w-full rounded-xl border-none bg-gray-50 py-3 ps-12 pe-4 text-start outline-none transition-all focus:ring-2 focus:ring-loly-sky" />
          </div>
        </div>

     <AgeRangesContent
      ranges={ranges}
      isLoading={query.isLoading}
      isError={query.isError}
      search={search}
      onRetry={() => void query.refetch()}
      onEdit={setFormRange}
      onDelete={setDeleteRange}
    />
      </main>

      {(isCreateOpen || formRange) && <AgeRangeFormDialog range={formRange ?? undefined} onClose={() => { setIsCreateOpen(false); setFormRange(null); }} />}
      {deleteRange && <DeleteAgeRangeDialog range={deleteRange} onClose={() => setDeleteRange(null)} />}
    </div>
  );
}
