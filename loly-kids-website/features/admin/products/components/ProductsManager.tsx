
// components/ProductsManager.tsx
'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { FaPlus } from 'react-icons/fa';
import Pagination from '../../../products/components/Pagination';
import { useAdminProducts } from '../hooks/useAdminProducts';
import ProductFormDialog from './ProductFormDialog';
import ProductRow from './ProductRow';
import StatsBar from './StatsBar';
import { toError } from '../../../../lib/errors';

export default function ProductsManager() {
  const t = useTranslations("AdminProducts");
  const [page, setPage] = useState(1);
  const [isOpen, setIsOpen] = useState(false);
  const { data, error, isPending, refetch } = useAdminProducts(page);
  const [dialog, setDialog] = useState<string | 'new' | null>(null);
  console.log("dtat",data)

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 md:px-6 py-10 text-start">
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 font-serif">{t("title")}</h1>
            <p className="text-gray-400 text-sm">{t("description2")}</p>
          </div>
          <button type="button" onClick={() => setDialog('new')}  className="flex items-center gap-2 bg-gray-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-loly-sky">
            <FaPlus /> {t("addProduct")}</button>
        </div>

        {isPending && <p>{t("loading")}</p>}
        {error && !data && (
          <p>{toError(error).message} <button type="button" onClick={() => refetch()} className="underline">{t("tryAgain")}</button></p>
        )}
        {data && (
          <>
            <StatsBar products={data.items} />
            <div className="space-y-4">
              {data.items.map((p) => <ProductRow key={p.id} product={p} onEdit={() => setDialog(p.id)} />)}
            </div>
            <Pagination page={page} totalPages={Math.ceil(data.totalCount / data.pageSize)} onChange={setPage} />
          </>
        )}
      </main>
      {dialog && <ProductFormDialog productId={dialog === 'new' ? undefined : dialog} onClose={() => setDialog(null)} />}
    </div>
  );
}
