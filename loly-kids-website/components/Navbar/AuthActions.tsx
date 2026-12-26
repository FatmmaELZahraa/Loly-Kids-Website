
import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';
import { LogOut } from 'lucide-react';
import { useLogout } from '../../features/Auth/hooks/useLogOut';

interface AuthActionsProps {
  isAuthenticated: boolean;
}

export default function AuthActions({
  isAuthenticated,
}: AuthActionsProps) {
  const t = useTranslations("Navbar");
  const { mutate, isPending } = useLogout();

  return (
    <div className="flex items-center gap-2 sm:gap-3 justify-end">
      {isAuthenticated ? (
        <button
          onClick={() => mutate()}
          disabled={isPending}
          className="hidden lg:flex items-center gap-2 bg-loly-pink text-white px-4 md:px-5 py-2 rounded-full text-xs font-bold shadow-sm hover:bg-loly-rose transition-all font-serif"
        >
          <LogOut size={15} />
          {isPending ? t("loggingOut") : t("logout")}
        </button>
      ) : (
        <>
          <Link href="/login" className="hidden lg:block">
            <span className="bg-loly-pink text-white px-4 md:px-5 py-2 rounded-full text-xs font-bold shadow-sm hover:bg-loly-rose transition-all font-serif inline-block">
              {t("signIn")}</span>
          </Link>

          <Link href="/signup" className="hidden lg:block">
            <span className="bg-white text-loly-blue border border-loly-blue px-4 md:px-5 py-2 rounded-full text-xs font-bold shadow-sm hover:bg-loly-blue hover:text-white transition-all font-serif inline-block">
              {t("signUp")}</span>
          </Link>
        </>
      )}
    </div>
  );
}