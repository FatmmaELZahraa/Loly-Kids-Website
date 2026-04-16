import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import { IoMailOutline, IoCallOutline, IoLocationOutline } from 'react-icons/io5';
  const Footer = () => {
  return (
    <footer className="bg-loly-pink border-t border-white/20 font-sans">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-white">
        
        {/* 1. Shopping Column */}
        <div>
          <h4 className="font-bold mb-3 text-white text-lg">Shopping</h4>
          <ul className="space-y-3 text-sm text-white/90">
            <li><a href="#" className="hover:text-loly-rose transition-colors">Clothes Collection</a></li>
            <li><a href="#" className="hover:text-loly-rose transition-colors">New Arrivals</a></li>
            <li><a href="#" className="hover:text-loly-rose transition-colors">Best Sellers</a></li>
          </ul>
        </div>

        {/* 2. Support Column */}
        <div>
          <h4 className="font-bold mb-3 text-white text-lg">Customer Care</h4>
          <ul className="space-y-3 text-sm text-white/90">
            <li><a href="#" className="hover:text-loly-rose transition-colors">Track Order</a></li>
            <li><a href="#" className="hover:text-loly-rose transition-colors">Shipping Policy</a></li>
            <li><a href="#" className="hover:text-loly-rose transition-colors">Returns & Exchange</a></li>
          </ul>
        </div>

        {/* 3. Contact Info Column - الأيقونات الجديدة هنا */}
        <div>
          <h4 className="text-white font-bold mb-3 text-lg">Contact Us</h4>
          <ul className="space-y-4 text-sm text-white/90">
            <li className="flex items-center gap-3">
              <IoLocationOutline size={20} className="text-white shrink-0" />
              <span>Cairo, Egypt - Al Obour City</span>
            </li>
            <li className="flex items-center gap-3">
              <IoCallOutline size={20} className="text-white shrink-0" />
              <span>+20 123 456 789</span>
            </li>
            <li className="flex items-center gap-3">
              <IoMailOutline size={20} className="text-white shrink-0" />
              <span>hello@lolykids.com</span>
            </li>
          </ul>
        </div>

        {/* 4. About & Social Media */}
        <div className="space-y-4">
          <h4 className="text-white font-bold text-xl font-serif italic text-center">Loly Kids</h4>
          <p className="text-white/90 text-sm leading-relaxed">
             Your destination for the most adorable and comfortable clothes for your little ones discover Trends Fashion and Style & Toys
          </p>
          
          <div className="flex gap-4 pt-2 justify-center">
            <a href="#" aria-label="Facebook" className="bg-white p-2 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white transition-all shadow-md">
              <FaFacebookF size={18} />
            </a>
            <a href="#" aria-label="Instagram" className="bg-white p-2 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white transition-all shadow-md">
              <FaInstagram size={18} />
            </a>
            <a href="#" aria-label="Twitter" className="bg-white p-2 rounded-full text-loly-pink hover:bg-loly-sky hover:text-white transition-all shadow-md">
              <FaTwitter size={18} />
            </a>
          </div>
        </div>
        
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10 py-6 px-6 text-center">
        <p className="text-white/70 text-xs italic">
          © 2026 Loly Kids Store. Designed for little wonders
        </p>
      </div>
    </footer>
  );
};

export default Footer;