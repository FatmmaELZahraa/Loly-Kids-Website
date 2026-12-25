// components/CheckoutView.tsx
'use client';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import Link from 'next/link';
import { useForm, useWatch } from 'react-hook-form';
import { FaFileInvoiceDollar, FaTruck } from 'react-icons/fa';
import { useCart } from '../../cart/hooks/useCart';
import { getAddresses } from '../../profile/api/get-addresses';
import { useMe } from '../../profile/hooks/useMe';
import type { CheckoutBody } from '../checkout.types';
import { useCheckoutPreview } from '../hooks/useCheckoutPreview';
import { usePaymentMethods } from '../hooks/usePaymentMethods';
import { usePlaceOrder } from '../hooks/usePlaceOrder';
import { checkoutSchema, type CheckoutValues } from '../schemas/schema';
import AddressSelector from './AddressSelector';
import GuestFields from './GuestFields';
import OrderSummary from './OrderSummary';
import PaymentMethods from './PaymentMethods';
import { profileKeys } from '../../profile/utils/profile.keys';
import { useState } from 'react';
import { Address } from '../../profile/profile.types';
import OrderItems from './OrderItems';
import { toError } from '../../../lib/errors';
import { Dialog, DialogContent } from '@mui/material';
import AddressForm from '../../profile/components/AddressForm';

export default function CheckoutView() {
  const { data: cart } = useCart();
  const { data: user, isPending: loadingUser } = useMe();
  const { data: methods = [] } = usePaymentMethods();
  const queryClient = useQueryClient();
const [knownIds, setKnownIds] = useState<string[] | null>(null); 
  const isGuest = !user;
  const { data: addresses = [] } = useQuery({
    queryKey: profileKeys.addresses,
    queryFn: ({ signal }) => getAddresses({ signal }),
    enabled: !!user,
  });

  const needsNotice = !!cart?.requiresCustomDelivery;
  const schema = checkoutSchema(isGuest, needsNotice);
  

  const { register, control, handleSubmit, setValue, setError, getValues, formState: { errors } } =
    useForm<CheckoutValues>({
      resolver: zodResolver(schema),
      defaultValues: {
        paymentMethodId: '', addressId: '', deliveryNoticeAcknowledged: false,
        guest: { fullName: '', phone: '', email: '', governorate: '', district: '', street: '', whatsAppPhone: '' },
      },
    });
  const values = useWatch({ control }) as CheckoutValues;
  const order = usePlaceOrder(setError, getValues);

  const paymentMethodId = values.paymentMethodId || methods[0]?.id || '';
  const addressId = values.addressId || (addresses.find((a) => a.isDefault) ?? addresses[0])?.id || '';

  const toBody = (v: CheckoutValues): CheckoutBody => ({
    paymentMethodId,
    addressId: isGuest ? null : addressId,
    guest: isGuest
      ? { ...v.guest, email: v.guest.email || null, whatsAppPhone: v.guest.whatsAppPhone || null, countryCode: 'EG' }
      : null,
  });

  // preview only when the required data is complete
  const ready =
    !loadingUser && !!paymentMethodId &&
    (isGuest ? schema.safeParse({ ...values, deliveryNoticeAcknowledged: true }).success : !!addressId);
  const preview = useCheckoutPreview(ready ? toBody(values) : null, cart ? JSON.stringify(cart.items.map((i) => [i.id, i.quantity,i.payableTotal])) : '');
  if (order.isSuccess) return <p className="p-10 text-center">Redirecting...</p>;
  if (!cart || loadingUser) return <p className="p-10 text-center">Loading...</p>;
  if (!cart.items.length)
    return <p className="p-10 text-center">Your cart is empty. <Link href="/clothes" className="underline">Start shopping</Link></p>;

  const onSubmit = handleSubmit((v) =>
    order.mutate({ ...toBody(v), deliveryNoticeAcknowledged: v.deliveryNoticeAcknowledged })
  );
  const closeAddressDialog = () => {
  // select the address that was just added
  const latest = queryClient.getQueryData<Address[]>(profileKeys.addresses) ?? [];
  const added = latest.find((a) => !knownIds?.includes(a.id));
  if (added) setValue('addressId', added.id);
  setKnownIds(null);
};
  return (
    <main className="max-w-5xl mx-auto w-full px-4 md:px-6 py-10 md:py-16" dir="ltr">
      <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        <section className="space-y-8">
          <h2 className="text-2xl font-bold text-gray-800 font-serif italic flex items-center gap-3">
            <FaTruck className="text-loly-sky" /> Shipping Information
          </h2>
          {isGuest
            ? <GuestFields register={register} errors={errors} />
            : <AddressSelector
                addresses={addresses}
                selected={addressId}
                onSelect={(id) => setValue('addressId', id)}
                onAddNew={() => setKnownIds(addresses.map((a) => a.id))}
                />}
        </section>

        <section className="bg-gray-50 rounded-[3rem] p-8 md:p-10">
            <h2 className="text-2xl font-bold mb-4 font-serif">Your Order</h2>
            <OrderItems items={cart.items} />
          <h2 className="text-2xl font-bold text-gray-800 font-serif italic mb-8 flex items-center gap-3">
            <FaFileInvoiceDollar className="text-loly-rose" /> Payment Method
          </h2>
          <PaymentMethods methods={methods} selected={paymentMethodId} onSelect={(id) => setValue('paymentMethodId', id)} />
          {errors.paymentMethodId && <p className="text-sm text-red-500">{errors.paymentMethodId.message}</p>}

          {needsNotice && (
            <label className="mt-6 flex gap-2 text-sm text-left">
              <input type="checkbox" {...register('deliveryNoticeAcknowledged')} />
              I understand that this order requires custom delivery.
            </label>
          )}
          {errors.deliveryNoticeAcknowledged && <p className="text-sm text-red-500">{errors.deliveryNoticeAcknowledged.message}</p>}
          {errors.root && <p className="mt-4 text-sm text-red-500">{errors.root.message}</p>}

         {preview.data?.data.deliveryNotice && (
            <p className="mt-4 text-sm text-orange-600">{preview.data?.data.deliveryNotice}</p>
            )}
            {preview.error && <p className="mt-4 text-sm text-red-500">{toError(preview.error).message}</p>}
            <OrderSummary
            total={preview.data?.data.payableTotal ?? cart.payableTotal}
            isPending={order.isPending}
            disabled={!preview.data ||preview.data?.data.hasBlockingIssues}
            />
        </section>
      </form>
      {user && knownIds && (
  <Dialog open onClose={closeAddressDialog} fullWidth maxWidth="sm">
    <DialogContent>
      <AddressForm userId={user.id} onDone={closeAddressDialog} />
    </DialogContent>
  </Dialog>
)}
    </main>
  );
}