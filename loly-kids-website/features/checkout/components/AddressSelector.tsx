
import { useTranslations } from 'next-intl';
// components/AddressSelector.tsx
import { Link } from '../../../i18n/navigation';
import type { Address } from '../../profile/profile.types';

export default function AddressSelector({ addresses, selected, onSelect,onAddNew }: {
  addresses: Address[];
  selected: string;
  onSelect: (id: string) => void;
  onAddNew: () => void
}) {
  const t = useTranslations("Checkout");
  return (
    <div className="space-y-3 text-start">
      {addresses.map((a) => (
        <label key={a.id} className={`flex gap-3 p-4 rounded-2xl border-2 cursor-pointer ${selected === a.id ? 'border-loly-pink' : 'border-gray-100'}`}>
          <input type="radio" name="address" checked={selected === a.id} onChange={() => onSelect(a.id)} />
          <span className="text-sm">
            <b>{a.governorate}, {a.district}</b><br />{a.street} · {a.whatsAppPhone}
          </span>
        </label>
      ))}
      <button type="button" onClick={onAddNew} className="text-sm font-bold text-loly-sky">
  {t("addNewAddress")}</button>
    </div>
  );
}