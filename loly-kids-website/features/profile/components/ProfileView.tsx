'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import type { Address, CurrentUser } from '../profile.types';
import AddressesTab from './AddressesTab';
// import OrdersTab from './OrdersTab';
import SettingsTab from './SettingsTab';
import { useAddresses } from '../hooks/useAddresses';
import { useMe } from '../hooks/useMe';
import Sidebar, { Tab } from './Sidebar';
// import Sidebar, { type Tab } from './Sidebar';

export default function ProfileView() {
  const t = useTranslations("Profile");
  const [tab, setTab] = useState<Tab>('settings');
  const { data: user } = useMe();
  const { data: addresses, isError, refetch } = useAddresses();

  if (!user) return null;

 return (
  <div className="max-w-6xl mx-auto px-4 py-6 md:p-10 font-sans">
    <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start" >
      <Sidebar user={user} active={tab} onChange={setTab} />
      <main className="flex-1 w-full bg-white rounded-3xl shadow-sm border border-loly-pink/20 p-5 md:p-10 min-h-100 md:min-h-125 order-2 md:order-2">
        {/* {tab === 'orders' && <OrdersTab />} */}
        {tab === 'address' &&
          (addresses ? <AddressesTab userId={user.id} addresses={addresses} />
            : isError ? <button onClick={() => refetch()}>{t("tryAgain")}</button>
            : <p>{t("loading")}</p>)}
        {tab === 'settings' && <SettingsTab user={user} />}
      </main>
    </div>
  </div>
);
}