'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { FaTrashAlt, FaPlus, FaMinus } from 'react-icons/fa';
import type { CartItem } from '../cart.types';
import { useRemoveCartItem } from '../hooks/useRemoveCartItem';
import { useUpdateCartItem } from '../hooks/useUpdateCartItem';
import { mediaUrl } from '../../productDetails/utils/media-url';

export default function CartItemRow({ item }: { item: CartItem }) {
  const t = useTranslations("Cart");
  const update = useUpdateCartItem();
  const remove = useRemoveCartItem();
  const busy = update.isPending || remove.isPending;
  const inStock = item.availableStock > 0;
  const setQuantity = (quantity: number) => update.mutate({ id: item.id, quantity });

  return (
    <div className="flex flex-col sm:flex-row items-center gap-6 p-6 bg-gray-50 rounded-[2.5rem] border border-gray-100 transition-all hover:shadow-sm">
      <div className="w-32 h-32 relative rounded-3xl overflow-hidden bg-white shrink-0 shadow-sm">
        {item.imageCardUrl && (
          <Image src={mediaUrl(item.imageCardUrl)} alt={item.name} fill sizes="128px" className="object-cover" />
        )}
      </div>

      <div className="flex-1 text-start">
        <div className="flex justify-between items-start mb-2">
          <h3 className="font-bold text-gray-800 text-lg md:text-xl font-serif">{item.name}</h3>
          <button type="button" aria-label={t("removeItem")} disabled={busy} onClick={() => remove.mutate(item.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-2 disabled:opacity-40">
            <FaTrashAlt />
          </button>
        </div>
        <p className="text-gray-500 text-sm mb-4">
          {[item.size, item.color].filter(Boolean).join(' · ')}
        </p>
        <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${inStock ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
          {inStock ? t("inStock") : t("outOfStock")}
        </span>
        {item.issues.length > 0 && <p className="mt-2 text-xs text-red-500">{t("thisItemNeedsYourAttention")}</p>}
      </div>

      <div className="flex flex-row sm:flex-col items-center justify-between sm:justify-center gap-6 w-full sm:w-32">
        <p className="font-bold text-loly-sky text-lg whitespace-nowrap">{item.payableTotal} {t("egp")}</p>

        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-3 py-1">
          <button type="button" aria-label={t("decreaseQuantity")} disabled={busy || item.quantity <= 1}
            onClick={() => setQuantity(item.quantity - 1)}
            className="text-gray-400 hover:text-loly-rose transition-colors disabled:opacity-40">
            <FaMinus size={10} />
          </button>
          <span className="font-bold text-gray-700 min-w-[20px] text-center">{item.quantity}</span>
          <button type="button" aria-label={t("increaseQuantity")} disabled={busy || item.quantity >= item.availableStock}
            onClick={() => setQuantity(item.quantity + 1)}
            className="text-gray-400 hover:text-loly-sky transition-colors disabled:opacity-40">
            <FaPlus size={10} />
          </button>
        </div>
      </div>
    </div>
  );
}