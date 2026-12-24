// components/StatsBar.tsx
import { FaExclamationTriangle, FaTimesCircle } from 'react-icons/fa';
import type { AdminProduct } from '../products.types';

export default function StatsBar({ products }: { products: AdminProduct[] }) {
  const stats = [
    { label: 'Low Stock (this page)', icon: <FaExclamationTriangle size={24} />, color: 'bg-orange-100 text-orange-600',
      count: products.filter((p) => p.totalStock > 0 && p.totalStock <= 5).length },
    { label: 'Out of Stock (this page)', icon: <FaTimesCircle size={24} />, color: 'bg-red-100 text-red-600',
      count: products.filter((p) => p.totalStock === 0).length },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
      {stats.map((s) => (
        <div key={s.label} className="bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100 flex items-center gap-4">
          <div className={`${s.color} p-4 rounded-2xl`}>{s.icon}</div>
          <div>
            <p className="text-gray-400 text-xs font-bold uppercase tracking-widest font-serif">{s.label}</p>
            <p className="text-2xl font-bold text-gray-800 font-serif">{s.count} Products</p>
          </div>
        </div>
      ))}
    </div>
  );
}