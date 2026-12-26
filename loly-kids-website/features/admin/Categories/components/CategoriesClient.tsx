'use client';


import { useTranslations } from 'next-intl';
import { useMemo, useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import { Pencil, Plus, Trash2 } from 'lucide-react';
import { useCategories } from '../hooks/useCategories';
import CategoryFormDialog from './CategoryFormDialog';
import DeleteCategoryDialog from './DeleteCategoryDialog';
import { AdminCategory } from '../categories.types';
import { CategoriesTable } from './categoriesTable';

export default function CategoriesClient() {
  const t = useTranslations("AdminCategories");
  const query = useCategories();
  const [search, setSearch] = useState('');
  const [editingCategory, setEditingCategory] = useState<AdminCategory | null>(null);
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [deletingCategory, setDeletingCategory] = useState<AdminCategory | null>(null);
  const allCategories = query.data ?? [];

  const filteredCategories = useMemo(() => {
    const searchValue = search.toLowerCase();

    return allCategories.filter((category) =>
      `${category.name} ${category.slug}`.toLowerCase().includes(searchValue)
    );
  }, [allCategories, search]);

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <main className="mx-auto max-w-7xl px-4 py-10 text-start md:px-6">
        <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-3xl font-bold text-gray-800">
              {t("categories")}</h1>
            <p className="text-sm text-gray-400">
              {t("description")}
            </p>
          </div>

          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-loly-sky px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-gray-800 sm:w-auto"
          >
            <Plus size={18} />
            {t("addCategory")}</button>
        </header>

        <div className="mb-8 rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="relative max-w-xl">
            <FaSearch className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("searchPlaceholder")}
              className="w-full rounded-xl bg-gray-50 py-3 ps-12 pe-4 outline-none focus:ring-2 focus:ring-loly-sky"
            />
          </div>
        </div>

        <section className="overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-xl">
          {query.isLoading ? (
            <div className="p-12 text-center text-sm text-gray-400">
              {t("loadingCategories")}
            </div>
          ) : query.isError ? (
            <div className="p-12 text-center">
              <p className="font-semibold text-red-500">
                {t("loadError")}
              </p>
              <button
                type="button"
                onClick={() => void query.refetch()}
                className="mt-2 text-sm font-bold text-loly-sky hover:underline"
              >
                {t("tryAgain")}</button>
            </div>
          ) : filteredCategories.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-semibold text-gray-700">
                {search ? t("noMatchingCategories") : t("noCategoriesYet")}
              </p>
              <p className="mt-1 text-sm text-gray-400">
                {search
                  ? t("noSearchResults")
                  : t("emptyDescription")}
              </p>
            </div>
          ) : (
            <CategoriesTable
              categories={filteredCategories}
              allCategories={allCategories}
              onEdit={setEditingCategory}
              onDelete={setDeletingCategory}
            />
          )}
        </section>

        {(isCreateOpen || editingCategory) && (
          <CategoryFormDialog
            categories={allCategories}
            category={editingCategory ?? undefined}
            onClose={() => {
              setIsCreateOpen(false);
              setEditingCategory(null);
            }}
          />
        )}

        {deletingCategory && (
          <DeleteCategoryDialog
            category={deletingCategory}
            onClose={() => setDeletingCategory(null)}
          />
        )}
      </main>
    </div>
  );
}



