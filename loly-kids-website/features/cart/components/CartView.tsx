'use client';

import { useTranslations } from 'next-intl';
import { Link } from '../../../i18n/navigation';
import { FaArrowLeft } from 'react-icons/fa';
import { useCart } from '../hooks/useCart';
import CartItemRow from './CartItemRow';
import { toError } from '../../../lib/errors';
import CartSummary from './CartSummary';
import EmptyCart from './EmptyCart';


export default function CartView() {
  const t = useTranslations("Cart");
  const { data: cart, error, refetch } = useCart();
  console.log("cart",cart)

  if (!cart) {
    return error ? (
      <p className="p-10 text-center">
        {toError(error).message}{' '}
        <button type="button" onClick={() => refetch()} className="underline">{t("tryAgain")}</button>
      </p>
    ) : (
      <p className="p-10 text-center">{t("loading")}</p>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-white">
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 md:px-6 py-10 md:py-16">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-800 font-serif mb-8 text-start flex items-center gap-3">
          {t("yourShoppingBag")}</h1>

        <div className="flex flex-col lg:flex-row gap-10">
          <div className="flex-1 space-y-6">
            {cart.items.length > 0 ? (
              cart.items.map((item) => <CartItemRow key={item.id} item={item} />)
            ) : (
              <EmptyCart />
            )}

            <Link href="/products" className="inline-flex items-center gap-2 text-gray-400 font-bold hover:text-loly-rose transition-colors mt-4 text-sm font-serif">
              <FaArrowLeft size={12} /> {t("continueShopping")}</Link>
          </div>

          <CartSummary cart={cart} />
        </div>
      </main>
    </div>
  );
}