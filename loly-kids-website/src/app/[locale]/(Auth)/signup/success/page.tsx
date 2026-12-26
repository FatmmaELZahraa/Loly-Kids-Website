import { useTranslations } from 'next-intl';
import { Link } from '../../../../../../i18n/navigation';
import { CheckCircle2, Mail } from 'lucide-react';
import LolyLogo from '../../../../../../components/LolyLogo';
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'signupSuccess', '/signup/success', { noIndex: true });
}

export default function SignupSuccessPage() {
  const t = useTranslations('Auth');
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <section className="w-full max-w-md rounded-3xl border-t-8 border-loly-pink bg-white p-8 text-center shadow-xl">
        <div className="mb-8">
          <LolyLogo />
        </div>

        <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-green-50 text-green-500">
          <CheckCircle2 size={48} aria-hidden="true" />
        </div>

        <h1 className="mb-3 font-serif text-2xl font-bold text-gray-800">{t('accountCreatedSuccessfully')}</h1>
        <p className="mb-6 leading-relaxed text-gray-600">
          {t('signupSuccessMessage')}
        </p>

        <div className="mb-8 flex items-center justify-center gap-2 rounded-2xl bg-loly-pink/10 p-4 text-sm text-gray-600">
          <Mail className="shrink-0 text-loly-pink" size={20} aria-hidden="true" />
          <span>{t('checkSpamFolder')}</span>
        </div>

        <Link
          href="/login"
          className="block w-full rounded-xl bg-loly-blue py-3 font-serif font-bold text-white shadow-lg transition-colors hover:opacity-90"
        >
          {t('goToLogin')}
        </Link>
      </section>
    </main>
  );
}
