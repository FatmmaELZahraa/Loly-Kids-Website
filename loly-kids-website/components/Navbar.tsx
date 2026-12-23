"use client";
import React, { useState } from 'react';
import { Search, ChevronDown, Bell, Menu, X } from 'lucide-react'; 
import { FaRegUser, FaShoppingBag } from 'react-icons/fa';
import Link from "next/link";


const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    
  return (
    <nav className="w-full shadow-sm font-sans relative z-50 bg-white">
      {/* 1. Top Bar - Hidden on very small screens to save vertical space */}
      <div className="bg-loly-pink text-loly-rose px-4 md:px-6 py-2 text-[10px] md:text-sm flex justify-between items-center">
        
        <div className="flex gap-4 items-center">
          <span className="text font-serif italic">Loly Kids Store</span>
          <div className="h-3 w-[1px] bg-loly-rose/30 hidden sm:block"></div>
        </div>
        <div className="flex gap-4 items-center">
          <span className="cursor-pointer hover:font-bold font-serif italic transition-all">AR</span>
          <div className="h-3 w-[1px] bg-loly-rose/30"></div>
          <span className="cursor-pointer font-serif italic hover:text-white transition-colors">Track Order</span>
        </div>
      </div>

      {/* 2. Main Header: Responsive Layout */}
      <div className="px-4 md:px-6 py-4 flex items-center justify-between gap-4">
        
        {/* LEFT: Icons & Mobile Menu Button */}
        <div className="flex items-center gap-2 sm:gap-4 md:min-w-[120px]">
          <button 
          suppressHydrationWarning
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-loly-sky hover:bg-gray-50 rounded-full transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-1 sm:gap-3">
          

            <Link href="/profile" className="text-loly-sky hover:scale-110 transition-transform p-1">
               <FaRegUser className="w-4 h-4 md:w-6 md:h-6" />
            </Link>
           <Link href="/cart">
            <button className="relative text-loly-sky hover:scale-110 transition-transform p-1" suppressHydrationWarning>
              <FaShoppingBag className="w-4 h-4 md:w-6 md:h-6" />
              <span className="absolute -top-1 -right-1 bg-loly-rose text-white text-[8px] md:text-[9px] w-4 h-4 flex items-center justify-center rounded-full border border-white">
                0
              </span>
            </button>
            </Link>
            <Link href="/userreview">
              <button className="relative text-loly-sky hover:scale-110 transition-transform p-1 group" suppressHydrationWarning>
              <Bell className="w-5 h-5 md:w-6 md:h-6" />
              <span className="absolute top-1 right-1 flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-loly-rose opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-loly-rose"></span>
              </span>
            </button>
            </Link>
          </div>
        </div>

        {/* CENTER: Main Links (Hidden on Mobile/Tablet) */}
        <div className="hidden md:flex items-center flex-1 justify-center">
          <ul className="flex items-center gap-4 lg:gap-8 text-gray-600 font-medium text-sm">
            <li className="flex items-center gap-2 bg-gray-50 border border-gray-100 px-3 lg:px-4 py-1.5 rounded-full hover:border-loly-sky transition-all cursor-pointer group">
              <Search size={14} className="text-gray-400 group-hover:text-loly-sky" />
              <span className="text-gray-400 group-hover:text-loly-sky text-xs">Search...</span>
            </li>
            <li className="hover:text-loly-sky transition-colors font-serif  bold"><Link href="/about">About</Link></li>
            <li className="hover:text-loly-rose transition-colors font-serif  bold"><Link href="/contact">Contact Us</Link></li>
            <li className="hover:text-loly-rose transition-colors font-serif  bold"><Link href="/">Home</Link></li>

          </ul>
        </div>

        {/* RIGHT: Auth Buttons (Sign up hidden on mobile) */}
        <div className="flex items-center gap-2 sm:gap-3 md:min-w-150px justify-end">
          <Link href="/login" className="hidden lg:block">
            <button className="bg-loly-pink text-white px-4 md:px-5 py-2 rounded-full text-xs font-bold shadow-sm hover:bg-loly-rose transition-all font-serif">
              Sign In
            </button>
          </Link>
          <Link href="/signup" className="hidden lg:block">
            <button className="bg-white text-loly-blue border border-loly-blue px-4 md:px-5 py-2 rounded-full text-xs font-bold shadow-sm hover:bg-loly-blue hover:text-white transition-all font-serif">
              Sign Up
            </button>
          </Link>
        </div>
      </div>

      {/* 3. Mobile Search (Visible only on small screens below desktop) */}
      <div className="md:hidden px-4 pb-4">
         <div className="flex items-center bg-gray-50 border border-gray-100 px-4 py-2 rounded-full">
            <Search size={16} className="text-gray-400" />
            <input type="text" placeholder="Search products..." className="bg-transparent w-full outline-none text-sm px-2 text-left" />
         </div>
      </div>

      {/* 4. Sub-Navigation (Categories) - Hidden on mobile */}
      <div className="bg-white border-t border-gray-50 hidden md:block">
        <div className="max-w-7xl mx-auto overflow-x-auto no-scrollbar">
          <ul className="flex justify-center gap-8 py-3 text-gray-500 font-medium text-[13px] whitespace-nowrap px-4">
            <li className="hover:text-loly-rose cursor-pointer flex items-center gap-1 transition-colors font-serif  bold">
               Clothes 
            </li>
            <li className="hover:text-loly-sky cursor-pointer transition-colors font-serif  bold">Shoes</li>
            <li className="hover:text-loly-rose cursor-pointer transition-colors font-serif  bold">Baby Bags</li>
            <li className="hover:text-loly-sky cursor-pointer transition-colors font-serif  bold">Toys</li>
            <li className="hover:text-loly-rose cursor-pointer transition-colors font-serif  bold">Accessories</li>
          </ul>
        </div>
      </div>

     {/* 5. Mobile Side Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-100 md:hidden shadow-2xl">
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setIsMobileMenuOpen(false)}></div>
          
          <div className="absolute top-0 left-0 w-280px h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">
            <div className="p-5 flex justify-between items-center border-b">
              <span className="font-serif italic font-bold text-loly-rose text-lg dir=ltr">Loly Kids Menu</span>
              <button onClick={() => setIsMobileMenuOpen(false)} className="hover:rotate-90 transition-transform duration-300">
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto">
              {/* --- أزرار الدخول الجديدة داخل المنيو --- */}
              <div className="flex flex-col gap-3 mb-8">
                <Link 
                  href="/login" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full bg-loly-pink text-white text-center py-3 rounded-xl font-bold shadow-md active:scale-95 transition-all"
                >
                  Sign In
                </Link>
                <Link 
                  href="/signup" 
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-full bg-white text-loly-blue border-2 border-loly-blue text-center py-3 rounded-xl font-bold active:scale-95 transition-all"
                >
                  Sign Up
                </Link>
              </div>

              <ul className="space-y-5 text-gray-700 font-semibold text-left">
                <li><Link href="/" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-loly-pink block font-serif  bold">Home</Link></li>
                <li><Link href="/about" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-loly-pink block font-serif  bold">About Us</Link></li>
                <li><Link href="/contact" onClick={() => setIsMobileMenuOpen(false)} className="hover:text-loly-pink block font-serif  bold">Contact Us</Link></li>

                <li className="pt-4 ">
                   <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-4 font-serif  bold">Shop Categories</p>
                   <ul className="space-y-4 text-gray-600 font-medium">
                      <li className="cursor-pointer font-serif  bold "> Clothes </li>
                      <li className="cursor-pointer font-serif  bold">Shoes</li>
                      <li className="cursor-pointer font-serif  bold">Baby Bags</li>
                      <li className="cursor-pointer font-serif  bold">Toys</li>
                   </ul>
                </li>
              </ul>
            </div>

            <div className="p-5  bg-gray-50 text-center">
               <p className="text-[10px] text-gray-400 italic">Loly Kids Store - Made with Love 2026</p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;