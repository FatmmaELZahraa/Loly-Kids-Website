"use client";

import { useTranslations } from 'next-intl';
import { Link } from '../i18n/navigation';
import React, { useState } from 'react';
import { FaUserCircle, FaBoxOpen, FaMapMarkerAlt, FaSignOutAlt, FaCamera, FaPlus, FaTrash } from 'react-icons/fa';
import { IoSettingsOutline } from 'react-icons/io5';
import { translateMessage } from "../i18n/translate-message";


const Profile = () => {
  const t = useTranslations("Profile");
  const [activeTab, setActiveTab] = useState('orders');

  const user = {
    name: "User Name",
    email: "user@example.com",
    avatar: null,
  };

  const tabs = [
    { id: 'orders', name: 'My Orders', icon: <FaBoxOpen /> },
    { id: 'address', name: 'Addresses', icon: <FaMapMarkerAlt /> },
    { id: 'settings', name: 'Settings', icon: <IoSettingsOutline /> },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 md:p-10 font-sans text-start">
      <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-start">


        {/* 1. Sidebar */}
        <aside className="w-full md:w-1/3 bg-white rounded-3xl shadow-sm border border-loly-pink/20 overflow-hidden order-1 md:order-2 md:sticky md:top-24">
          <div className="bg-loly-pink/10 p-6 md:p-8 flex flex-col items-center">
            <div className="relative group">
              <div className="w-20 h-20 md:w-24 md:h-24 rounded-full bg-loly-pink flex items-center justify-center text-white border-4 border-white shadow-md overflow-hidden">
                {user.avatar ? <img src={user.avatar} alt={t("profile")} className="w-full h-full object-cover" /> : <FaUserCircle size={50} className="md:size-60" />}
              </div>
              <button className="absolute bottom-0 end-0 bg-loly-rose text-white p-2 rounded-full shadow-lg hover:scale-110 transition-transform border-2 border-white">
                <FaCamera size={12} />
              </button>
            </div>
            <h2 className="mt-4 text-lg md:text-xl font-bold text-gray-800">{user.name || t("mamaLoly")}</h2>
            <p className="text-gray-500 text-xs md:text-sm">{user.email || "mama@lolykids.com"}</p>
          </div>

          <nav className="p-4">
            <ul className="grid grid-cols-3 md:grid-cols-1 gap-2">
              {tabs.map((tab) => (
                <li key={tab.id}>
                  <button
                    onClick={() => setActiveTab(tab.id)}
                    className={`w-full flex flex-col md:flex-row items-center gap-2 md:gap-3 px-2 md:px-4 py-3 rounded-2xl transition-all ${
                      activeTab === tab.id
                      ? 'bg-loly-rose text-white shadow-md shadow-loly-rose/30'
                      : 'text-gray-600 hover:bg-loly-pink/10 hover:text-loly-rose'
                    }`}
                  >
                    <span className="text-lg">{tab.icon}</span>
                    <span className="font-medium text-[10px] md:text-sm">{translateMessage(tab.name, "Profile", t)}</span>
                  </button>
                </li>
              ))}
              <li className="pt-2 md:pt-4 border-t border-gray-100 col-span-3 md:col-span-1">
                <Link href="/login" className="w-full flex items-center justify-center md:justify-start gap-3 px-4 py-3 rounded-2xl text-red-400 hover:bg-red-50 transition-all">
                  <FaSignOutAlt className="text-lg" />
                  <span className="font-medium text-sm">{t("logout")}</span>
                </Link>
              </li>
            </ul>
          </nav>
        </aside>

        {/* 2. Main Content Area */}
        <main className="flex-1 w-full bg-white rounded-3xl shadow-sm border border-loly-pink/20 p-5 md:p-10 min-h-[400px] md:min-h-[500px] order-2 md:order-1">

          {activeTab === 'orders' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 md:slide-in-from-left-4 duration-500">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 font-serif text-start">{t("orderHistory")}</h3>
              <div className="border-2 border-dashed border-loly-pink/30 rounded-3xl p-8 md:p-12 flex flex-col items-center justify-center text-center">
                <div className="bg-loly-pink/10 p-5 rounded-full text-loly-rose mb-4">
                  <FaBoxOpen size={35} />
                </div>
                <p className="text-gray-500 italic text-sm md:text-base">{t("emptyOrders")}</p>
                <button className="mt-4 bg-loly-sky text-white px-6 md:px-8 py-2 rounded-full font-bold hover:shadow-lg transition-all hover:scale-105 text-sm">
                  {t("startShopping")}</button>
              </div>
            </div>
          )}

          {activeTab === 'address' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 md:slide-in-from-left-4 duration-500">
              <div className="flex flex-row justify-between items-center mb-6">
                   <button className="flex items-center gap-2 bg-loly-sky/10 text-loly-sky px-4 py-2 rounded-full text-xs md:text-sm font-bold hover:bg-loly-sky hover:text-white transition-all">
                  <FaPlus size={10} /> {t("addNew")}</button>
                 <h3 className="text-xl md:text-2xl font-bold text-gray-800 font-serif text-start">{t("addresses")}</h3>

              </div>
              <div className="grid grid-cols-1 gap-4 justify-items-end">
                <div className="border border-loly-blue/20 rounded-2xl p-4 flex flex-row items-center gap-4 bg-gray-50/50 w-full md:max-w-md">
                  <div className="bg-white p-3 rounded-full text-loly-sky shadow-sm shrink-0">
                    <FaMapMarkerAlt size={16} />
                  </div>
                  <div className="flex-1 min-w-0 text-start ">
                    <p className="font-bold text-gray-800 text-sm md:text-base truncate">{t("homeAddress")}</p>
                    <p className="text-[11px] md:text-sm text-gray-500 line-clamp-1">{t('sampleAddress')}</p>
                  </div>
                  <button className="text-red-300 hover:text-red-500 p-2 shrink-0 transition-colors">
                    <FaTrash size={14} />
                  </button>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="animate-in fade-in slide-in-from-bottom-4 md:slide-in-from-left-4 duration-500">
              <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 font-serif text-start">{t("accountSettings")}</h3>
              <form className="space-y-4 md:space-y-6 w-full max-w-2xl text-start">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-1 md:space-y-2">
                    <label className="text-xs md:text-sm font-semibold text-gray-600 block px-1 text-start">{t("fullName")}</label>
                    <input
                      type="text"
                      placeholder={t("enterFullName")}
                      className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 md:py-2.5 focus:border-loly-sky outline-none transition-all text-sm text-start placeholder:text-start"
                    />
                  </div>
                  <div className="space-y-1 md:space-y-2">
                    <label className="text-xs md:text-sm font-semibold text-gray-600 block px-1 text-start">{t("phoneNumber")}</label>
                    <input
                      type="tel"
                      placeholder="01xxxxxxxxx"
                      className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 md:py-2.5 focus:border-loly-sky outline-none transition-all text-sm text-start placeholder:text-start"
                    />
                  </div>
                </div>
                <div className="space-y-1 md:space-y-2">
                  <label className="text-xs md:text-sm font-semibold text-gray-600 block px-1 text-start">{t("emailAddress")}</label>
                  <input
                    type="email"
                    placeholder="email@example.com"
                    className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 md:py-2.5 focus:border-loly-sky outline-none transition-all text-sm text-start placeholder:text-start"
                  />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                  <div className="space-y-1 md:space-y-2">
                    <label className="text-xs md:text-sm font-semibold text-gray-600 block px-1 text-start">{t("newPassword")}</label>
                    <input
                      type="password"
                      placeholder="********"
                      className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 md:py-2.5 focus:border-loly-sky outline-none transition-all text-sm text-start placeholder:text-start"
                    />
                  </div>
                  <div className="space-y-1 md:space-y-2">
                    <label className="text-xs md:text-sm font-semibold text-gray-600 block px-1 text-start">{t("currentPassword")}</label>
                    <input
                      type="password"
                      placeholder="********"
                      className="w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 md:py-2.5 focus:border-loly-sky outline-none transition-all text-sm text-start placeholder:text-start"
                    />
                  </div>
                </div>
                <div className="pt-4">
                  <button className="w-full md:w-auto bg-loly-pink text-white px-10 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-all text-sm">
                    {t("saveChanges")}</button>
                </div>
              </form>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default Profile;
