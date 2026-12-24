"use client";

import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { CurrentUser } from "../features/profile/profile.types";



interface AdminNavbarProps {
  admin: CurrentUser;
}

const adminLinks = [
  {
    name: "Orders",
    href: "/admin/orders",
    mobileName: "Orders Management",
    roles: ["Admin", "Support"],
  },
  {
    name: "Inventory",
    href: "/admin/products",
    mobileName: "Inventory",
    roles: ["Admin", "Support"],
  },
  {
    name: "Categories",
    href: "/admin/categories",
    mobileName: "Categories",
    roles: ["Admin"],
  },
   {
    name: "Age Ranges",
    href: "/admin/age-ranges",
    mobileName: "Age Ranges Management",
    roles: ["Admin"],
  },
  {
    name: "Offers",
    href: "/admin/offers",
    mobileName: "Offers",
    roles: ["Admin"],
  },
  {
    name: "Email Templates",
    href: "/admin/emails",
    mobileName: "Email System",
    roles: ["Admin"],
  },
  {
    name: "Reviews",
    href: "/admin/reviews",
    mobileName: "Reviews Control",
    roles: ["Admin"],
  },
];

export default function AdminNavbar({ admin }: AdminNavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

   console.log("admin",admin.role)
  const visibleLinks = adminLinks.filter((link) =>
    link.roles.includes(admin.role)
  );

  return (
    <nav className="w-full shadow-sm font-sans relative z-50 bg-white">
      {/* Top Bar */}
      <div className="bg-loly-pink text-loly-rose px-4 md:px-6 py-2 text-[10px] md:text-sm flex justify-between items-center">
        <span className="font-serif italic">Loly Kids Store</span>

        <span className="font-bold font-serif">{admin.role}</span>
      </div>

      {/* Main Header */}
      <div className="px-4 md:px-6 py-4 flex items-center justify-between gap-4">
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-loly-sky hover:bg-gray-50 rounded-full"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center flex-1 justify-center">
          <ul className="flex items-center gap-4 lg:gap-8 text-gray-600 font-bold text-sm">
            {visibleLinks.map((link) => (
              <li
                key={link.href}
                className="hover:text-loly-sky transition-colors font-serif"
              >
                <Link href={link.href}>{link.name}</Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden shadow-2xl">
          <div
            className="absolute inset-0 bg-black/40 backdrop-blur-sm"
            onClick={() => setIsMobileMenuOpen(false)}
          />

          <div className="absolute top-0 left-0 w-[280px] h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300 text-left">
            <div className="p-5 flex justify-between items-center">
              <span className="font-serif italic font-bold text-loly-rose text-lg">
                Admin Menu
              </span>

              <button onClick={() => setIsMobileMenuOpen(false)}>
                <X className="w-6 h-6 text-gray-400" />
              </button>
            </div>

            <div className="p-5 flex-1 overflow-y-auto text-left">
              <div className="mb-6 p-4 bg-gray-50 rounded-2xl border border-loly-sky/20">
                <p className="text-[10px] uppercase font-bold text-loly-sky">
                  Logged in as
                </p>
                <p className="text-sm font-bold text-gray-800">
                  {admin.fullName} ({admin.role})
                </p>
              </div>

              <ul className="space-y-5 text-gray-700 font-semibold">
                {visibleLinks.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block font-serif text-loly-rose"
                    >
                      {link.mobileName}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-5 bg-gray-50 text-center">
              <p className="text-[10px] text-gray-400 italic">
                Loly Kids Store Dashboard 2026
              </p>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}