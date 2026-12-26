
// components/AddressesTab.tsx
'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import { useDeleteAddress } from '../hooks/useDeleteAddress';
import type { Address } from '../profile.types';
import AddressForm from './AddressForm';
import { useSetDefaultAddress } from '../hooks/useSetDefaultAddress';
import DeleteAddressDialog from './deletConfirmation';

export default function AddressesTab({ userId, addresses }: { userId: string; addresses: Address[] }) {
  const t = useTranslations("Profile");
  const [editing, setEditing] = useState<Address | 'new' | null>(null);
  const [selectedAddressId, setSelectedAddressId] = useState<string|null>(null);
  const [openDeleteDialog, setOpenDeleteDialog] = useState(false)
  const remove = useDeleteAddress();
  const setDefault = useSetDefaultAddress();

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-2xl font-bold text-gray-800 font-serif">{t("addresses")}</h3>
        <button type="button" onClick={() => setEditing('new')} className="flex items-center gap-2 text-loly-sky font-bold text-sm">
          <FaPlus /> {t("addNew")}</button>
      </div>

      {editing && (
        <AddressForm
          key={editing === 'new' ? 'new' : editing.id}
          userId={userId}
          address={editing === 'new' ? undefined : editing}
          onDone={() => setEditing(null)}
        />
      )}

      {!addresses.length && <p className="text-gray-500">{t("noAddresses")}</p>}

      {addresses.map((a) => (
        <div key={a.id} className="border border-loly-blue/20 rounded-2xl p-4 flex justify-between gap-4 bg-gray-50/50">
          <div>
            <p className="font-bold text-sm">{a.governorate}, {a.district} {a.isDefault && '(Default)'}</p>
            <p className="text-sm text-gray-500">{a.street} · {a.whatsAppPhone}</p>
          </div>
          <div className="flex items-center gap-3 text-sm">
            {!a.isDefault && <button type="button" onClick={() => setDefault.mutate(a.id)}>{t("setDefault")}</button>}
            <button type="button" onClick={() => setEditing(a)}>{t("edit")}</button>
           <button
  type="button"
  aria-label={t("deleteAddress")}
  disabled={remove.isPending}
  onClick={() => {
    setSelectedAddressId(a.id);
    setOpenDeleteDialog(true);
  }}
  className="text-red-400"
>
  <FaTrash />
</button>
          </div>
        </div>
      ))}
     { selectedAddressId&&
      <DeleteAddressDialog addressId={selectedAddressId} open={openDeleteDialog} onClose={()=>setOpenDeleteDialog(false)}/>}
    </div>
  );
}
