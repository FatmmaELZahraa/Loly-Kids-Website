'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '../../../../../i18n/navigation';
import { FaCheckCircle } from 'react-icons/fa';
import { Order } from '../../../../../features/checkout/checkout.types';

export default function ConfirmOrderPage() {
  const t = useTranslations('ConfirmOrder');
  const [order, setOrder] = useState<Order | null>();

  useEffect(() => {
    const saved = sessionStorage.getItem('lastOrder');
    setOrder(saved ? JSON.parse(saved) : null);
  }, []);

  if (order === undefined) return <p className="p-10 text-center">{t('loading')}</p>;

  if (!order) {
    return (
      <p className="p-10 text-center">
        {t('noRecentOrder')} <Link href="/products" className="underline">{t('startShopping')}</Link>
      </p>
    );
  }

  const { shippingAddress: address } = order;

  return (
    <main className="max-w-lg mx-auto px-4 py-16 text-center space-y-4">
      <FaCheckCircle className="mx-auto text-green-500" size={64} />
      <h1 className="text-3xl font-bold font-serif text-gray-800">{t('thankYou', { name: order.customerName })}</h1>
      <p>{t('orderNumber')}: <b>{order.orderNumber}</b></p>
      <div className="bg-gray-50 rounded-3xl p-6 text-start text-sm space-y-2">
        <p>{t('status')}: {order.orderStatus}</p>
        <p>{t('payment')}: {order.paymentMethodName}</p>
        <p>{t('total', { total: order.payableTotal, currency: t('egp'), shippingNote: t('shippingNotIncluded') })}</p>
        <p>{t('address')}: {address.governorate}, {address.district}, {address.street}</p>
      </div>
      <Link href="/products" className="inline-block bg-loly-pink text-white px-8 py-3 rounded-full font-bold">
        {t('continueShopping')}
      </Link>
    </main>
  );
}
