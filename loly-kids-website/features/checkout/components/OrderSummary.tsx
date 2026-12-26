
import { useTranslations } from 'next-intl';
// components/OrderSummary.tsx
import { FaCheckCircle } from 'react-icons/fa';

export default function OrderSummary({ total, disabled, isPending }: { total: number; disabled: boolean; isPending: boolean }) {
  const t = useTranslations("Checkout");
  return (
    <div className="mt-10 pt-6 border-t border-gray-200">
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-gray-400 text-xs uppercase tracking-widest font-serif">{t("itemsTotal")}</span>
        <span className="text-2xl font-bold text-gray-800 font-serif">{total} {t("egp")}</span>
      </div>
      <p className="text-xs text-gray-400 mb-6">{t("shippingNotIncluded")}</p>
      <button type="submit" disabled={disabled || isPending}
        className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-loly-sky flex items-center justify-center gap-3 disabled:opacity-40">
        {isPending ? t("placingOrder") : t("placeMyOrder")} <FaCheckCircle />
      </button>
    </div>
  );
}