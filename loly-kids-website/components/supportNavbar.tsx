"use client";

import { useTranslations } from 'next-intl';
import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react'; 
import { FaRegUser, FaShieldAlt } from 'react-icons/fa'; // أضفت أيقونة درع للـ Admin
import { Link } from '../i18n/navigation';
import LanguageSwitcher from './LanguageSwitcher';
import { translateMessage } from "../i18n/translate-message";


const SupportNavbar = () => {
  const t = useTranslations("SupportNavbar");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const adminUser = {
    role: "Normal Admin",
    name: "Fatma"
  };
  const NavItems:{label:string,href:string}[]=[
    {
      label:" Orders",
      href:"orders"
    },
    {
      label:"Inventory",
      href:"products"

    },
    {
      label:"AgeRanges",
      href:"age-ranges"

    }
  ]

  return (
    <nav className="w-full shadow-sm font-sans relative z-50 bg-white">
      {/* 1. Top Bar */}
      <div className="bg-loly-pink text-loly-rose px-4 md:px-6 py-2 text-[10px] md:text-sm flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <span className="text font-serif italic">Loly Kids Store</span>
          
      
        
        </div>
        <div className="flex gap-4 items-center">
          <div className="h-3 w-[1px] bg-loly-rose/30"></div>
          <LanguageSwitcher />
  <span className="flex items-center gap-1 font-bold font-serif">
           {adminUser.role}
          </span>        </div>
      </div>

      {/* 2. Main Header */}
      <div className="px-4 md:px-6 py-4 flex items-center justify-between gap-4">
        
        {/* LEFT: User Profile */}
        <div className="flex items-center gap-2 sm:gap-4">
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            aria-label={t('openMenu')}
            className="md:hidden p-2 text-loly-sky hover:bg-gray-50 rounded-full"
          >
            <Menu className="w-6 h-6" />
          </button>

          {/* <Link href="/admin/profile" className="text-loly-sky hover:scale-110 transition-transform p-1">
            <FaRegUser className="w-4 h-4 md:w-6 md:h-6" />
          </Link> */}
        </div>

        {/* CENTER: Navigation Links - Conditional Rendering */}
        <div className="hidden md:flex items-center flex-1 justify-center">
          <ul className="flex items-center gap-4 lg:gap-8 text-gray-600 font-bold text-sm">
            {NavItems.map((navItem)=>(
              <li key={navItem.label} className="hover:text-loly-sky transition-colors font-serif">
              <Link href={`/admin/${navItem.href}`}>{translateMessage(navItem.label.trim(), "SupportNavbar", t)}</Link>
            </li>

            ))}
           

           
          </ul>
        </div>
      </div>

      {/* 5. Mobile Side Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden shadow-2xl">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          
          <div className="absolute top-0 start-0 w-[280px] h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300 text-start">
             <div className="p-5 flex justify-between items-center ">
                          <span className="font-serif italic font-bold text-loly-rose text-lg">  {t("adminMenu")}</span>
                          <button onClick={() => setIsMobileMenuOpen(false)} aria-label={t('closeMenu')} className="hover:rotate-90 transition-transform duration-300">
                            <X className="w-6 h-6 text-gray-400" />
                          </button>
                        </div>

            <div className="p-5 flex-1 overflow-y-auto text-start">
              <div className="mb-6 p-4 bg-gray-50 rounded-2xl border border-loly-sky/20">
                <p className="text-[10px] uppercase font-bold text-loly-sky">{t("loggedInAs")}</p>
                <p className="text-sm font-bold text-gray-800">{adminUser.name} ({adminUser.role})</p>
              </div>

              <ul className="space-y-5 text-gray-700 font-semibold">
                <li><Link href="/admin/orders" className="block font-serif text-loly-rose ">{t("ordersManagement")}</Link></li>
                <li><Link href="/admin/products" className="block font-serif text-loly-rose">{t("inventory")}</Link></li>

             
              </ul>
            </div>

            <div className="p-5 bg-gray-50 text-center">
               <p className="text-[10px] text-gray-400 italic">{t("lolyKidsStoreDashboard2026")}</p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default SupportNavbar;







