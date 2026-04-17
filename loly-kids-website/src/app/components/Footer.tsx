import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { IoMailOutline, IoCallOutline, IoLocationOutline } from 'react-icons/io5';

const Footer = () => {
  return (
    <footer className="bg-loly-pink border-t border-white/20 font-sans text-left justify-start">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-white">
                {/* 3. Contact Info Column */}
                
 <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
  <h4 className="font-bold mb-5 text-white text-lg border-b border-white/10 pb-2 inline-block">
    Contact Us
  </h4>
  <ul className="space-y-4 text-sm text-white/90">
    {/* الموقع: الأيقونة تسبق النص */}
    <li className="flex items-start gap-3 group justify-start">
      <span>Cairo, Egypt - Al Obour City</span>
            <IoLocationOutline size={20} className="text-white shrink-0 group-hover:scale-110 transition-transform" />

    </li>

    <li className="flex items-center gap-3 group justify-start">
      <span>+20 123 456 789</span>
            <IoCallOutline size={20} className="text-white shrink-0 group-hover:scale-110 transition-transform" />

    </li>

    {/* الإيميل: الأيقونة تسبق النص */}
    <li className="flex items-center gap-3 group justify-start">
      <span>hello@lolykids.com</span>
            <IoMailOutline size={20} className="text-white shrink-0 group-hover:scale-110 transition-transform" />

    </li>
  </ul>
</div>
        {/* 1. Shopping Column */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
          <h4 className="font-bold mb-5 text-white text-lg border-b border-white/10 pb-2 inline-block">Shopping</h4>
          <ul className="space-y-3 text-sm text-white/90">
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all">Clothes Collection</a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all">New Arrivals</a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all">Best Sellers</a></li>
          </ul>
        </div>

        {/* 2. Customer Care Column */}
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-700">
          <h4 className="font-bold mb-5 text-white text-lg border-b border-white/10 pb-2 inline-block">Customer Care</h4>
          <ul className="space-y-3 text-sm text-white/90">
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all">Track Order</a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-loly-rose hover:translate-x-1 inline-block transition-all">Returns & Exchange</a></li>
          </ul>
        </div>

        {/* 3. Contact Info Column */}


        {/* 4. About & Social Media */}
        <div className="space-y-5 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          <h4 className="text-white font-bold text-xl font-serif italic text-center">Loly Kids</h4>
          <p className="text-white/90 text-sm leading-relaxed text-left max-w-xs">
            Your destination for the most adorable and comfortable clothes for your little ones. Discover Trends, Fashion, Style & Toys.
          </p>
          
          <div className="flex gap-4 pt-2 justify-center">
            <a href="#" aria-label="Facebook" className="bg-white p-2.5 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white hover:-translate-y-1 transition-all shadow-md">
              <FaFacebookF size={18} />
            </a>
            <a href="#" aria-label="Instagram" className="bg-white p-2.5 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white hover:-translate-y-1 transition-all shadow-md">
              <FaInstagram size={18} />
            </a>
            <a href="#" aria-label="Twitter" className="bg-white p-2.5 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white hover:-translate-y-1 transition-all shadow-md">
              <FaTwitter size={18} />
            </a>
          </div>
        </div>
        
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/70 text-xs italic text-center md:text-left">
            © 2026 Loly Kids Store. Designed with love for little wonders.
          </p>
          <div className="flex gap-6 text-[10px] text-white/50 uppercase tracking-widest">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;