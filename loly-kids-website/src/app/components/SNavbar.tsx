"use client";
import React, { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react'; 
import { FaRegUser, FaShieldAlt } from 'react-icons/fa'; // أضفت أيقونة درع للـ Admin
import Link from "next/link";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // منطق الصلاحيات: في المشروع الحقيقي يتم جلب هذا من الـ Auth Context أو JWT
  const adminUser = {
    role: "Super Admin", // جربي تغييرها لـ "Normal Admin" للاختبار
    name: "Fatma"
  };

  const isSuperAdmin = adminUser.role === "Super Admin";

  return (
    <nav className="w-full shadow-sm font-sans relative z-50 bg-white">
      {/* 1. Top Bar */}
      <div className="bg-loly-pink text-loly-rose px-4 md:px-6 py-2 text-[10px] md:text-sm flex justify-between items-center">
        <div className="flex gap-4 items-center">
          <span className="text font-serif italic">Loly Kids Store</span>
          
      
        
        </div>
        <div className="flex gap-4 items-center">
          <div className="h-3 w-[1px] bg-loly-rose/30"></div>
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
            {/* روابط متاحة لجميع المسؤولين */}
            <li className="hover:text-loly-sky transition-colors font-serif ">
              <Link href="/SuperAdmin/orders">Orders</Link>
            </li>
            <li className="hover:text-loly-sky transition-colors font-serif">
              <Link href="/SuperAdmin/products">Inventory</Link>
            </li>

            {/* روابط تظهر فقط للـ Super Admin */}
            {isSuperAdmin && (
              <>
                <li className="hover:text-loly-rose transition-colors font-serif  border-l ps-4 border-gray-100">
                  <Link href="/SuperAdmin/categories">Categories</Link>
                </li>
                <li className="hover:text-loly-rose transition-colors font-serif ">
                  <Link href="/SuperAdmin/offers">Offers</Link>
                </li>
                <li className="hover:text-loly-rose transition-colors font-serif ">
                  <Link href="/SuperAdmin/emails">Email Templates</Link>
                </li>
                <li className="hover:text-loly-rose transition-colors font-serif ">
                  <Link href="/SuperAdmin/reviews">Reviews</Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {/* 5. Mobile Side Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden shadow-2xl">
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)}></div>
          
          <div className="absolute top-0 left-0 w-[280px] h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300 dir=ltr text-left">
            <div className="p-5 flex justify-between items-center border-b">
              <span className="font-serif italic font-bold text-loly-rose text-lg dir=ltr">Loly Admin</span>
              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto text-left">
              <div className="mb-6 p-4 bg-gray-50 rounded-2xl border border-loly-sky/20">
                <p className="text-[10px] uppercase font-bold text-loly-sky">Logged in as</p>
                <p className="text-sm font-bold text-gray-800">{adminUser.name} ({adminUser.role})</p>
              </div>

              <ul className="space-y-5 text-gray-700 font-semibold">
                <li><Link href="/admin/orders" className="block font-serif italic hover:text-loly-sky">Orders Management</Link></li>
                <li><Link href="/admin/products" className="block font-serif italic hover:text-loly-sky">Inventory</Link></li>

                {isSuperAdmin && (
                  <div className="pt-4 border-t space-y-5">
                    <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold font-serif">Super Admin Tools</p>
                    <li><Link href="/admin/categories" className="block font-serif italic text-loly-rose">Categories</Link></li>
                    <li><Link href="/admin/offers" className="block font-serif italic text-loly-rose">Flash Offers</Link></li>
                    <li><Link href="/admin/emails" className="block font-serif italic text-loly-rose">Email System</Link></li>
                    <li><Link href="/admin/reviews" className="block font-serif italic text-loly-rose">Reviews Control</Link></li>
                  </div>
                )}
              </ul>
            </div>

            <div className="p-5 bg-gray-50 text-center">
               <p className="text-[10px] text-gray-400 italic">Loly Kids Store Dashboard 2026</p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;







