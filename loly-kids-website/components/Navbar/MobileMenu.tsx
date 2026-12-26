'use client';


import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';
import { LogOut, X } from 'lucide-react';
import { useLogout } from '../../features/Auth/hooks/useLogOut';
import { translateMessage } from "../../i18n/translate-message";


interface Category {
  id: string;
  name: string;
  slug: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
  categories: Category[];
}

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
];

export default function MobileMenu({
  isOpen,
  onClose,
  isAuthenticated,
  categories,
}: MobileMenuProps) {
  const t = useTranslations("Navbar");
  const { mutate, isPending } = useLogout();

  if (!isOpen) return null;

  const handleLogout = () => {
    mutate(undefined, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <div className="fixed inset-0 z-[100] md:hidden shadow-2xl">
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm animate-in fade-in duration-300"
        onClick={onClose}
      />

      {/* Drawer */}
      <div className="absolute top-0 start-0 w-[280px] h-full bg-white shadow-2xl flex flex-col animate-in slide-in-from-left duration-300">

        {/* Header */}
        <div className="p-5 flex justify-between items-center border-b">
          <span className="font-serif italic font-bold text-loly-rose text-lg">
            {t("lolyKidsMenu")}</span>

          <button
            onClick={onClose}
            aria-label={t("closeMenu")}
            className="hover:rotate-90 transition-transform duration-300"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="p-5 flex-1 overflow-y-auto">

          {/* Authentication */}
          {!isAuthenticated ? (
            <div className="flex flex-col gap-3 mb-8">
              <Link
                href="/login"
                onClick={onClose}
                className="w-full bg-loly-pink text-white text-center py-3 rounded-xl font-bold shadow-md active:scale-95 transition-all"
              >
                {t("signIn")}</Link>

              <Link
                href="/signup"
                onClick={onClose}
                className="w-full bg-white text-loly-blue border-2 border-loly-blue text-center py-3 rounded-xl font-bold active:scale-95 transition-all"
              >
                {t("signUp")}</Link>
            </div>
          ) : (
            <button
              onClick={handleLogout}
              disabled={isPending}
              className="w-full flex items-center justify-center gap-2 bg-loly-pink text-white py-3 rounded-xl font-bold shadow-md mb-8 disabled:opacity-50"
            >
              <LogOut size={18} />
              {isPending ? t("loggingOut") : t("logout")}
            </button>
          )}

          {/* Main Links */}
          <ul className="space-y-5 text-gray-700 font-semibold text-start">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={onClose}
                  className="hover:text-loly-pink block font-serif"
                >
                  {translateMessage(link.name, "Navbar", t)}
                </Link>
              </li>
            ))}

            {/* Categories */}
            <li className="pt-4">
              <p className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-4 font-serif">
                {t("shopCategories")}</p>

              <ul className="space-y-4 text-gray-600 font-medium">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/categories/${category.slug}`}
                      onClick={onClose}
                      className="block hover:text-loly-rose font-serif"
                    >
                      {category.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
          </ul>
        </div>

        {/* Footer */}
        <div className="p-5 bg-gray-50 text-center">
          <p className="text-[10px] text-gray-400 italic">
            {t("storeTagline")}</p>
        </div>
      </div>
    </div>
  );
}
