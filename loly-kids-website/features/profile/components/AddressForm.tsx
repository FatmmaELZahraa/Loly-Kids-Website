
// components/AddressForm.tsx
'use client';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateAddress } from '../hooks/useCreateAddress';
import { useUpdateAddress } from '../hooks/useUpdateAddress';
import type { Address } from '../profile.types';
import TextField from './TextField';
import { addressSchema, AddressValues } from '../schemas/addressSchema';
import { translateMessage } from "../../../i18n/translate-message";


export default function AddressForm({ userId, address, onDone }: {
  userId: string;
  address?: Address;
  onDone: (createdAddress?: Address) => void;
}) {
  const t = useTranslations("Profile");
  const { register, handleSubmit, setError, formState: { errors } } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: address ?? { governorate: '', district: '', street: '', whatsAppPhone: '', isDefault: false },
  });
  const create = useCreateAddress(setError);
  const update = useUpdateAddress(setError);

  const onSubmit = handleSubmit((values) => {
    if (create.isPending || update.isPending) return;
    const body = { ...values, userId, countryCode: 'EG' };
    if (address) update.mutate({ ...body, addressId: address.id }, { onSuccess: () => onDone() });
    else create.mutate(body, { onSuccess: (createdAddress) => onDone(createdAddress) });
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3 border rounded-2xl p-4">
      <TextField label={t("governorate")} error={errors.governorate?.message && (translateMessage(errors.governorate.message ?? '', "Profile", t))} {...register('governorate')} />
      <TextField label={t("district")} error={errors.district?.message && (translateMessage(errors.district.message ?? '', "Profile", t))} {...register('district')} />
      <TextField label={t("street")} error={errors.street?.message && (translateMessage(errors.street.message ?? '', "Profile", t))} {...register('street')} />
      <TextField label={t("whatsappPhone")} type="tel" error={errors.whatsAppPhone?.message && (translateMessage(errors.whatsAppPhone.message ?? '', "Profile", t))} {...register('whatsAppPhone')} />
      <label className="flex gap-2 text-sm"><input type="checkbox" {...register('isDefault')} /> {t("defaultAddress")}</label>
      {errors.root && <p className="text-sm text-red-500">{translateMessage(errors.root.message ?? '', "Profile", t)}</p>}
      <div className="flex gap-3">
        <button disabled={create.isPending || update.isPending} aria-busy={create.isPending || update.isPending} className="bg-loly-sky text-white px-6 py-2 rounded-full font-bold disabled:opacity-60">{t("save")}</button>
        <button type="button" onClick={() => onDone()}>{t("cancel")}</button>
      </div>
    </form>
  );
}
