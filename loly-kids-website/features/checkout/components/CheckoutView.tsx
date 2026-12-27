
// components/CheckoutView.tsx
'use client';
import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { Link } from '../../../i18n/navigation';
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
import type { Address } from '../../profile/profile.types';
import OrderItems from './OrderItems';
import { toError } from '../../../lib/errors';
import AddressForm from '../../profile/components/AddressForm';
import { translateMessage } from "../../../i18n/translate-message";


export default function CheckoutView() {
  const t = useTranslations("Checkout");
  const { data: cart } = useCart();
  const { data: user, isPending: loadingUser } = useMe();
  const { data: methods = [] } = usePaymentMethods();
  const queryClient = useQueryClient();
  const [isAddingAddress, setIsAddingAddress] = useState(false);
  const isGuest = !user;
  const addressesQuery = useQuery({
    queryKey: profileKeys.addresses,
    queryFn: ({ signal }) => getAddresses({ signal }),
    enabled: !!user,
  });
  const addresses = addressesQuery.data ?? [];

 
  const schema = checkoutSchema(isGuest, true);
  

  const { register, control, handleSubmit, setValue, setError, getValues, formState: { errors } } =
    useForm<CheckoutValues>({
      resolver: zodResolver(schema),
      mode: 'onBlur',
      reValidateMode: 'onChange',
      defaultValues: {
        paymentMethodId: '', addressId: '', deliveryNoticeAcknowledged: false,
        guest: { fullName: '', phone: '', email: '', governorate: '', district: '', street: '', whatsAppPhone: '' },
      },
    });
  const values = useWatch({ control }) as CheckoutValues;
  const order = usePlaceOrder(setError, getValues);

  const paymentMethodId = values.paymentMethodId || methods[0]?.id || '';
  const addressId = values.addressId || (addresses.find((a) => a.isDefault) ?? addresses[0])?.id || '';
  const hasValidSelectedAddress = addresses.some((address) => address.id === addressId);
  const showAddressForm = !!user && !addressesQuery.isPending && !addressesQuery.isError &&
    (addresses.length === 0 || isAddingAddress);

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
    (isGuest ? schema.safeParse({ ...values, deliveryNoticeAcknowledged: true }).success : hasValidSelectedAddress);
  const preview = useCheckoutPreview(ready ? toBody(values) : null, cart ? JSON.stringify(cart.items.map((i) => [i.id, i.quantity,i.payableTotal])) : '');
   const needsNotice = !!cart?.requiresCustomDelivery || !!preview.data?.data.deliveryNotice;
  if (order.isSuccess) return <p className="p-10 text-center">{t("redirecting")}</p>;
  if (!cart || loadingUser) return <p className="p-10 text-center">{t("loading")}</p>;
  if (!cart.items.length)
    return <p className="p-10 text-center">{t("yourCartIsEmpty")}<Link href="/products" className="underline">{t("startShopping")}</Link></p>;

  const onSubmit = handleSubmit((v) =>
    order.mutate({ ...toBody(v), deliveryNoticeAcknowledged: v.deliveryNoticeAcknowledged })
  );
  const handleAddressDone = (createdAddress?: Address) => {
    if (createdAddress) {
      queryClient.setQueryData<Address[]>(profileKeys.addresses, (current = []) => {
        const existingIndex = current.findIndex((address) => address.id === createdAddress.id);
        if (existingIndex === -1) return [...current, createdAddress];
        return current.map((address) => address.id === createdAddress.id ? createdAddress : address);
      });
      setValue('addressId', createdAddress.id, { shouldValidate: true });
    }
    setIsAddingAddress(false);
  };

  const shippingSection = (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 font-serif italic flex items-center gap-3">
        <FaTruck className="text-loly-sky" /> {t("shippingInformation")}
      </h2>
      <GuestFields register={register} errors={errors} />
    </section>
  );

  const authenticatedShippingSection = (
    <section className="space-y-8">
      <h2 className="text-2xl font-bold text-gray-800 font-serif italic flex items-center gap-3">
        <FaTruck className="text-loly-sky" /> {t("shippingInformation")}
      </h2>
      {addressesQuery.isPending ? (
        <p className="text-sm text-gray-500">{t("loading")}</p>
      ) : addressesQuery.isError ? (
        <p className="text-sm text-red-500">{toError(addressesQuery.error).message}</p>
      ) : showAddressForm ? (
        <div className="space-y-4">
          <h3 className="text-lg font-bold text-gray-800 font-serif">{t("addNewAddress")}</h3>
          <AddressForm userId={user.id} onDone={handleAddressDone} />
        </div>
      ) : (
        <AddressSelector
          addresses={addresses}
          selected={addressId}
          onSelect={(id) => setValue('addressId', id, { shouldValidate: true })}
          onAddNew={() => setIsAddingAddress(true)}
        />
      )}
    </section>
  );

  const orderSection = (
    <section className="bg-gray-50 rounded-[3rem] p-8 md:p-10">
      <h2 className="text-2xl font-bold mb-4 font-serif">{t("yourOrder")}</h2>
      <OrderItems items={cart.items} />
      <h2 className="text-2xl font-bold text-gray-800 font-serif italic mb-8 flex items-center gap-3">
        <FaFileInvoiceDollar className="text-loly-rose" /> {t("paymentMethod")}
      </h2>
      <PaymentMethods methods={methods} selected={paymentMethodId} onSelect={(id) => setValue('paymentMethodId', id)} />
      {errors.paymentMethodId && <p className="text-sm text-red-500">{translateMessage(errors.paymentMethodId.message ?? '', "Checkout", t)}</p>}

      {needsNotice && (
        <label className="mt-6 flex gap-2 text-sm text-start">
          <input type="checkbox" {...register('deliveryNoticeAcknowledged')} />
          {t("acknowledgeCustomDelivery")}
        </label>
      )}
      {errors.deliveryNoticeAcknowledged && <p className="text-sm text-red-500">{translateMessage(errors.deliveryNoticeAcknowledged.message ?? '', "Checkout", t)}</p>}
      {errors.root && <p className="mt-4 text-sm text-red-500">{translateMessage(errors.root.message ?? '', "Checkout", t)}</p>}

      {preview.data?.data.deliveryNotice && (
        <p className="mt-4 text-sm text-orange-600">{t("deliveryNotice")}</p>
      )}
      {preview.error && <p className="mt-4 text-sm text-red-500">{toError(preview.error).message}</p>}
      <OrderSummary
        total={preview.data?.data.payableTotal ?? cart.payableTotal}
        isPending={order.isPending}
        disabled={isGuest
          ? preview.data?.data.hasBlockingIssues === true
          : !hasValidSelectedAddress || isAddingAddress || !preview.data || preview.data.data.hasBlockingIssues}
      />
    </section>
  );

  return (
    <main className="max-w-5xl mx-auto w-full px-4 md:px-6 py-10 md:py-16">
      {isGuest ? (
        <form onSubmit={onSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {shippingSection}
          {orderSection}
        </form>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {authenticatedShippingSection}
          <form onSubmit={onSubmit} noValidate className="min-w-0">
            {orderSection}
          </form>
        </div>
      )}
    </main>
  );
}
