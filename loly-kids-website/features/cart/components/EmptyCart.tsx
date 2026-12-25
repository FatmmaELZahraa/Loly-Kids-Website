import Link from 'next/link';

export default function EmptyCart() {
  return (
    <div className="text-center py-20 bg-gray-50 rounded-[3rem]">
      <p className="text-gray-400 mb-6">Your cart is currently empty.</p>
      <Link href="/clothes" className="bg-loly-pink text-white px-8 py-3 rounded-full font-bold shadow-lg">
        Start Shopping
      </Link>
    </div>
  );
}