
import { useTranslations } from 'next-intl';
import LanguageSwitcher from '../LanguageSwitcher';

export default function TopBar() {
  const t = useTranslations("Navbar");
  return (
    <div className="bg-loly-pink text-loly-rose px-4 md:px-6 py-2 text-[10px] md:text-sm flex justify-between items-center">
      <span className="font-serif italic">Loly Kids Store</span>

      <div className="flex items-center gap-4">
        <span className="cursor-pointer font-serif italic hover:text-white transition-colors">
          {t("trackOrder")}
        </span>
        <LanguageSwitcher />
      </div>
    </div>
  );
}
