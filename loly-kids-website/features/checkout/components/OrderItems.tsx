
import { useTranslations } from 'next-intl';
// components/OrderItems.tsx
import Image from 'next/image';
import type { CartItem } from '../../cart/cart.types';
import { mediaUrl } from '../../productDetails/utils/media-url';

export default function OrderItems({ items }: { items: CartItem[] }) {
  const t = useTranslations("Checkout");
  return (
    <ul className="space-y-3 mb-8">
      {items.map((item) => (
        <li key={item.id} className="flex items-center gap-3 bg-white rounded-2xl p-3 text-start">
          <div className="relative w-16 h-16 shrink-0 rounded-xl overflow-hidden bg-gray-50">
            {item.imageCardUrl && (
              <Image src={mediaUrl(item.imageCardUrl)} alt={item.name} fill sizes="64px" className="object-cover" />
            )}
          </div>
          <div className="flex-1">
            <p className="font-bold text-sm text-gray-800">{item.name}</p>
            <p className="text-xs text-gray-400">
              {[item.size, item.color, `Qty: ${item.quantity}`].filter(Boolean).join(' · ')}
            </p>
          </div>
          <p className="text-sm font-bold">{item.payableTotal} {t("egp")}</p>
        </li>
      ))}
    </ul>
  );
}