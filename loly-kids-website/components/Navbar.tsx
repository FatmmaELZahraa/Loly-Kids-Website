'use client';


import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { Menu } from 'lucide-react';
import TopBar from './Navbar/TopBar';
import ProfileActions from './Navbar/ProfileActions';
import CenterLinks from './Navbar/CenterLinks';
import AuthActions from './Navbar/AuthActions';
import CategoriesNav from './Navbar/CategoriesNav';
import MobileMenu from './Navbar/MobileMenu';
import { useCart } from '../features/cart/hooks/useCart';


interface Category {
  id: string;
  name: string;
  slug: string;
}

interface NavbarProps {
  isAuthenticated?: boolean;
  categories?: Category[];
}

export default function Navbar({
  isAuthenticated = false,
  categories = [],
}: NavbarProps) {
  const t = useTranslations("Navbar");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { data: cart, error } = useCart();

  const closeMobileMenu = () => setIsMobileMenuOpen(false);

  return (
    <nav className="w-full shadow-sm font-sans relative z-50 bg-white">
      <TopBar />

      <div className="px-4 md:px-6 py-4 flex items-center justify-between gap-4">

        {/* Left */}
        <div className="flex items-center gap-2 sm:gap-4 md:min-w-[120px]">
          <button
            onClick={() => setIsMobileMenuOpen(true)}
            className="md:hidden p-2 text-loly-sky"
            aria-label={t("openMenu")}
          >
            <Menu className="w-6 h-6" />
          </button>

          <ProfileActions isAuthenticated={isAuthenticated} cartCount={cart?.totalItemsCount ??0} />
        </div>

        {/* Center */}
        <CenterLinks />

        {/* Right */}
        <AuthActions isAuthenticated={isAuthenticated} />
      </div>

      <CategoriesNav categories={categories} />

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        isAuthenticated={isAuthenticated}
        categories={categories}
      />
    </nav>
  );
}