import Link from 'next/link';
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
  return (
    <div className="flex items-center gap-1 sm:gap-3">
      {isAuthenticated && (
        <Link
          href="/profile"
          aria-label="Profile"
          className="text-loly-sky hover:scale-110 transition-transform p-1"
        >
          <FaRegUser className="w-4 h-4 md:w-6 md:h-6" />
        </Link>
      )}

      <Link href="/cart" aria-label="Shopping cart">
        <span className="relative text-loly-sky p-1 inline-block">
          <FaShoppingBag className="w-4 h-4 md:w-6 md:h-6" />
          <span className="absolute -top-1 -right-1 bg-loly-rose text-white text-[9px] w-4 h-4 flex items-center justify-center rounded-full">
            {cartCount}
          </span>
        </span>
      </Link>

      <Link href="/userreview" aria-label="Notifications">
        <Bell className="w-5 h-5 md:w-6 md:h-6 text-loly-sky" />
      </Link>
    </div>
  );
}