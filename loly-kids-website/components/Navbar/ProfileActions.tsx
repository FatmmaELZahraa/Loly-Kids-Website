
import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';
import { Bell } from 'lucide-react';
import { FaRegUser, FaShoppingBag } from 'react-icons/fa';

interface ProfileActionsProps {
  isAuthenticated: boolean;
  cartCount:number
}

export default function ProfileActions({
  isAuthenticated,
  cartCount
}: ProfileActionsProps) {
  const t = useTranslations("Navbar");
  return (
    <div className="flex items-center gap-1 sm:gap-3">
      {isAuthenticated && (
        <Link
          href="/profile"
          aria-label={t("profile")}
          className="text-loly-sky hover:scale-110 transition-transform p-1"
        >
          <FaRegUser className="w-4 h-4 md:w-6 md:h-6" />
        </Link>
      )}

      <Link href="/cart" aria-label={t("shoppingCart")}>
        <span className="relative text-loly-sky p-1 inline-block">
          <FaShoppingBag className="w-4 h-4 md:w-6 md:h-6" />
          <span className="absolute -top-1 -end-1 bg-loly-rose text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        </span>
      </Link>

      <Link href="/userreview" aria-label={t("notifications")}>
        <Bell className="w-5 h-5 md:w-6 md:h-6 text-loly-sky" />
      </Link>
    </div>
  );
}