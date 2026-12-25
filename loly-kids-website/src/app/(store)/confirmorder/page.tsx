'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { FaCheckCircle } from 'react-icons/fa';
import { Order } from '../../../../features/checkout/checkout.types';

export default function ConfirmOrderPage() {
  const [order, setOrder] = useState<Order | null>();

  useEffect(() => {
    const saved = sessionStorage.getItem('lastOrder');
    setOrder(saved ? JSON.parse(saved) : null);
  }, []);

  if (order === undefined) return <p className="p-10 text-center">Loading...</p>;

  if (!order) {
    return (
      <p className="p-10 text-center">
        No recent order. <Link href="/clothes" className="underline">Start shopping</Link>
      </p>
    );
  }

  const { shippingAddress: address } = order;

  return (
    <main className="max-w-lg mx-auto px-4 py-16 text-center space-y-4" dir="ltr">
      <FaCheckCircle className="mx-auto text-green-500" size={64} />
      <h1 className="text-3xl font-bold font-serif text-gray-800">Thank you, {order.customerName}!</h1>
      <p>Order number: <b>{order.orderNumber}</b></p>
      <div className="bg-gray-50 rounded-3xl p-6 text-left text-sm space-y-2">
        <p>Status: {order.orderStatus}</p>
        <p>Payment: {order.paymentMethodName}</p>
        <p>Total: {order.payableTotal} EGP (shipping not included)</p>
        <p>Address: {address.governorate}, {address.district}, {address.street}</p>
      </div>
      <Link href="/clothes" className="inline-block bg-loly-pink text-white px-8 py-3 rounded-full font-bold">
        Continue Shopping
      </Link>
    </main>
  );
}