
import { getTranslations } from 'next-intl/server';
import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { IoMailOutline, IoCallOutline, IoLocationOutline } from 'react-icons/io5';

const Footer = async () => {
  const t = await getTranslations("Footer");
  return (
    <footer className="bg-loly-pink border-t border-white/20 font-sans text-start justify-start">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-white">
                {/* 3. Contact Info Column */}
                

        {/* 1. Shopping Column */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h4 className="font-bold mb-5 text-white text-lg border-b border-white/10 pb-2 inline-block font-serif">{t("shopping")}</h4>
          <ul className="space-y-1 text-sm text-white/90">
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif">{t("clothesCollection")}</a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif">{t("newArrivals")}</a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif">{t("bestSellers")}</a></li>
          </ul>
        </div>

        {/* 2. Customer Care Column */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h4 className="font-bold mb-5 text-white text-lg border-b border-white/10 pb-2 inline-block font-serif">{t("customerCare")}</h4>
          <ul className="space-y-1 text-sm text-white/90">
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif">{t("trackOrder")}</a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif">{t("shippingPolicy")}</a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif">{t("returnsExchange")}</a></li>
          </ul>
        </div>

 

  <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h4 className="font-bold mb-5 text-white text-lg border-b border-white/10 pb-2 inline-block font-serif">{t("contactUs")}</h4>
          <ul className="space-y-1 text-sm text-white/90">
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif"><span>{t("storeAddress")}</span></a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif ">  <span> 123 456 10 +20</span></a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all font-serif"><span>hello@lolykids.com</span></a></li>
          </ul>
        </div>
        {/* 4. About & Social Media */}
        <div className="space-y-1 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h4 className="text-white font-bold text-xl font-serif italic text-center">Loly Kids</h4>
          <p className="text-white/90 text-sm leading-relaxed text-start max-w-xs">
            {t("description")}</p>
          
          <div className="flex gap-4 pt-2 justify-center">
            <a href="#" aria-label={t('facebook')} className="bg-white p-2.5 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white hover:-translate-y-1 transition-all shadow-md">
              <FaFacebookF size={18} />
            </a>
            <a href="#" aria-label={t('instagram')} className="bg-white p-2.5 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white hover:-translate-y-1 transition-all shadow-md">
              <FaInstagram size={18} />
            </a>
            <a href="#" aria-label={t('twitter')} className="bg-white p-2.5 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white hover:-translate-y-1 transition-all shadow-md">
              <FaTwitter size={18} />
            </a>
          </div>
        </div>
        
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-3 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/70 text-xs italic text-center md:text-start">
            {t("copyright")}
          </p>
          <div className="flex gap-6 text-[10px] text-white/50 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">{t("privacyPolicy")}</a>
            <a href="#" className="hover:text-white transition-colors">{t("termsOfService")}</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
