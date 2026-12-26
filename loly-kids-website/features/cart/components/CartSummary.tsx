
import { useTranslations } from 'next-intl';
import { Link } from '../../../i18n/navigation';
import type { Cart } from '../cart.types';

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-gray-400 font-serif">
      <span>{label}</span>
      <span className="font-bold text-white">{value}</span>
    </div>
  );
}

export default function CartSummary({ cart }: { cart: Cart }) {
  const t = useTranslations("Cart");
  const disabled = cart.hasBlockingIssues || !cart.items.length;
  const button = 'w-full bg-loly-sky text-white py-5 rounded-2xl font-bold text-lg shadow-lg flex items-center justify-center';

  return (
    <aside className="w-full lg:w-96">
      <div className="bg-gray-900 text-white rounded-[3rem] p-8 md:p-10 sticky top-28 shadow-2xl shadow-gray-200">
        <h2 className="text-2xl font-bold mb-8 border-b border-white/10 pb-4 text-start font-serif">{t("orderSummary")}</h2>

        <div className="space-y-4 mb-8 text-start">
          <Row label={t("subtotal")} value={`${cart.subtotal} EGP`} />
          {cart.discountTotal > 0 && <Row label={t("discount")} value={`-${cart.discountTotal} EGP`} />}
          {cart.depositTotal > 0 && <Row label={t("deposit")} value={`${cart.depositTotal} EGP`} />}
          <Row label={t("shippingCost")} value={t("atCheckout")} />
          <div className="pt-4 border-t border-white/10 flex justify-between items-end">
            <span className="text-lg font-serif">{t("totalAmount")}</span>
            <span className="text-2xl font-bold font-serif">{cart.payableTotal} {t("egp")}</span>
          </div>
        </div>

        {disabled ? (
          <button type="button" disabled className={`${button} opacity-40`}>{t("checkOutNow")}</button>
        ) : (
          <Link href="/checkout" className={`${button} hover:bg-loly-rose transition-all active:scale-95`}>
            {t("checkOutNow")}</Link>
        )}
      </div>
    </aside>
  );
}
