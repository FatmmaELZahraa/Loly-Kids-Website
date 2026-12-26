'use client';


import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '../../../i18n/navigation';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { forgotPasswordSchema, ForgotPasswordValues } from '../schemas/forgot-password';
import { useForgotPassword } from '../hooks/useForgotPassword';
import LolyLogo from '../../../components/LolyLogo';
import { translateMessage } from "../../../i18n/translate-message";




export default function ForgotPassword() {
  const t = useTranslations("Auth");
  const { register, handleSubmit, setError, formState: { errors } } =
    useForm<ForgotPasswordValues>({
      resolver: zodResolver(forgotPasswordSchema),
      defaultValues: { identifier: '' },
    });
  const { mutate, isPending, isSuccess, variables, reset } = useForgotPassword(setError);

  const onSubmit = handleSubmit(({ identifier }) =>
    mutate({
      identifier,
      countryCode: identifier.includes('@') ? null : 'EG',
    })
  );

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border-t-8 border-loly-sky p-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-8">
          <LolyLogo />
        </div>

        {!isSuccess ? (
          <div className="animate-in slide-in-from-end-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 font-serif">{t("forgotPassword")}</h2>
            <p className="text-gray-500 text-sm mb-6">
              {t("resetPasswordInstructions")}</p>

            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="text-start">
                <label htmlFor="identifier" className="block text-sm font-semibold text-gray-600 mb-1 px-1">
                  {t("emailOrPhone")}</label>
                <div className="relative">
                  <Mail className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    id="identifier"
                    type="text"
                    placeholder={t('emailPlaceholder')}
                    className="w-full ps-12 pe-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-loly-sky outline-none transition-all bg-gray-50/50"
                    {...register('identifier')}
                  />
                </div>
                {errors.identifier && <p className="mt-1 text-sm text-red-500">{translateMessage(errors.identifier.message ?? '', "Auth", t)}</p>}
              </div>

              {errors.root && <p className="text-sm text-red-500 text-center">{translateMessage(errors.root.message ?? '', "Auth", t)}</p>}

              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-loly-sky text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-loly-sky/20 hover:bg-loly-blue hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-60"
              >
                {isPending ? t("sending") : t("sendResetLink")}
              </button>
            </form>

            <div className="mt-8 text-center">
              <Link href="/login" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-loly-sky transition-colors">
                <ArrowLeft size={16} /> {t("backToLogin")}</Link>
            </div>
          </div>
        ) : (
          <div className="text-center animate-in slide-in-from-bottom-4 duration-500">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-500 rounded-full mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3 font-serif">{t("checkYourMessages")}</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              {t("resetLinkSent")}<br />
              <span className="font-bold text-gray-800">{variables?.identifier}</span>
            </p>
            <button type="button" onClick={() => reset()} className="text-loly-sky font-bold hover:underline">
              {t("tryAnotherEmailOrPhone")}</button>
          </div>
        )}
      </div>
    </div>
  );
}
