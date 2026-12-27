
import { useTranslations } from 'next-intl';
// components/PaymentMethods.tsx
import { FaMoneyBillWave } from 'react-icons/fa';
import type { PaymentMethod } from '../checkout.types';

export default function PaymentMethods({ methods, selected, onSelect }: {
  methods: PaymentMethod[];
  selected: string;
  onSelect: (id: string) => void;
}) {
  const t = useTranslations("Checkout");
  return (
    <div className="space-y-4">
      {[...methods].sort((a, b) => a.displayOrder - b.displayOrder).map((m) => (
        <label key={m.id} className={`p-5 rounded-2xl border-2 cursor-pointer flex items-center gap-4 ${selected === m.id ? 'border-loly-pink bg-white shadow-md' : 'border-gray-100'}`}>
          <input type="radio" name="payment" className="accent-loly-pink" checked={selected === m.id} onChange={() => onSelect(m.id)} />
          {/* <FaMoneyBillWave className="text-xl text-loly-pink" /> */}
          <span className="text-start">
            <span className="block font-bold text-gray-800 text-sm">{m.name}</span>
            {m.description && <span className="block text-[10px] text-gray-400">{m.description}</span>}
            {m.requiresManualPaymentConfirmation && <span className="block text-[10px] text-gray-400">{t("requiresAdminConfirmation")}</span>}
          </span>
        </label>
      ))}
    </div>
  );
}