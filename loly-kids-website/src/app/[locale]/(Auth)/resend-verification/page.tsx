'use client';
import { useEffect, useState } from 'react';
import { useTranslations } from 'next-intl';
import { Link } from '../../../../../i18n/navigation';
import { useResendVerification } from '../../../../../features/Auth/hooks/useResendVerification';

export default function Page() {
  const t = useTranslations('Auth');
  const [identifier, setIdentifier] = useState('');
  const { mutate, isPending } = useResendVerification();

  useEffect(() => {
    setIdentifier(sessionStorage.getItem('verifyIdentifier') ?? '');
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-4 p-4 text-center">
      <h1 className="text-xl font-bold">{t('pleaseVerifyEmail')}</h1>
      <p>{identifier}</p>
      <button
        onClick={() => mutate({ identifier })}
        disabled={!identifier || isPending}
        className="bg-loly-pink text-white font-bold px-6 py-3 rounded-xl disabled:opacity-60"
      >
        {isPending ? t('sending') : t('resendVerificationEmail')}
      </button>
      <Link href="/login" className="text-loly-blue">{t('backToLogin')}</Link>
    </div>
  );
}
