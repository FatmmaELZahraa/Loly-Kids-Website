// components/AddressForm.tsx
'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateAddress } from '../hooks/useCreateAddress';
import { useUpdateAddress } from '../hooks/useUpdateAddress';
import type { Address } from '../profile.types';
import TextField from './TextField';
import { addressSchema, AddressValues } from '../schemas/addressSchema';

export default function AddressForm({ userId, address, onDone }: { userId: string; address?: Address; onDone: () => void }) {
  const { register, handleSubmit, setError, formState: { errors } } = useForm<AddressValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: address ?? { governorate: '', district: '', street: '', whatsAppPhone: '', isDefault: false },
  });
  const create = useCreateAddress(setError);
  const update = useUpdateAddress(setError);

  const onSubmit = handleSubmit((values) => {
    const body = { ...values, userId, countryCode: 'EG' };
    if (address) update.mutate({ ...body, addressId: address.id }, { onSuccess: onDone });
    else create.mutate(body, { onSuccess: onDone });
  });

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-3 border rounded-2xl p-4">
      <TextField label="Governorate" error={errors.governorate?.message} {...register('governorate')} />
      <TextField label="District" error={errors.district?.message} {...register('district')} />
      <TextField label="Street" error={errors.street?.message} {...register('street')} />
      <TextField label="WhatsApp Phone" type="tel" error={errors.whatsAppPhone?.message} {...register('whatsAppPhone')} />
      <label className="flex gap-2 text-sm"><input type="checkbox" {...register('isDefault')} /> Default address</label>
      {errors.root && <p className="text-sm text-red-500">{errors.root.message}</p>}
      <div className="flex gap-3">
        <button disabled={create.isPending || update.isPending} className="bg-loly-sky text-white px-6 py-2 rounded-full font-bold disabled:opacity-60">Save</button>
        <button type="button" onClick={onDone}>Cancel</button>
      </div>
    </form>
  );
}