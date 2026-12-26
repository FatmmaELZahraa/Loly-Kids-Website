'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '../i18n/navigation';
import { useTransition } from 'react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations('Navbar');
  const pathname = usePathname();
  const router = useRouter();
    const [isPending, startTransition] = useTransition();


  const toggleLanguage = () => {
     startTransition(() => {
    router.replace(pathname, { locale: locale === 'en' ? 'ar' : 'en' });
    });
    
  };

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={toggleLanguage}
      className="font-serif font-bold hover:text-white transition-colors"
      aria-label={locale === 'en' ? t("switchLanguageToArabic") : t("switchLanguageToEnglish")}
    >
      {locale === 'en' ? 'العربية' : 'English'}
    </button>
  );
}
