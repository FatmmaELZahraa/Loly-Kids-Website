'use client';


import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { Link } from '../../../i18n/navigation';
import LolyLogo from '../../../components/LolyLogo';
import { useLogin } from '../hooks/useLogin';
import { loginSchema, type LoginValues } from '../schemas/login';
import GoogleButton from './GoogleButton';
import { translateMessage } from "../../../i18n/translate-message";


interface LoginFormProps {
  isOpen: boolean;
  onClose: () => void;
  isPage?: boolean;
}

const LoginForm = () => {
  const t = useTranslations("Auth");
  const [showPassword, setShowPassword] = useState(false);
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { identifier: '', password: '' },
  });
  const { mutate, isPending } = useLogin(setError);


  const onSubmit = handleSubmit((values) =>
    mutate({
      ...values,
      countryCode: values.identifier.includes('@') ? null : 'EG',
    })
  );

  const containerClasses = 'w-full flex items-center justify-center p-4 bg-gray-50 min-h-screen'

  return (
    <div className={containerClasses}>
      <div className={`relative bg-white p-8 rounded-2xl  w-full max-w-md border-t-8 border-loly-pink animate-in fade-in zoom-in duration-300 my-auto shadow-lg }`}>
       

        <div className="text-center mb-6">
          <LolyLogo />
        </div>

        <form className="space-y-4" onSubmit={onSubmit} noValidate>
          <div className="text-start rounded-xl">
            <label htmlFor="identifier" className="block text-sm font-semibold text-gray-600 mb-1 px-1 font-serif">
              {t("emailOrPhone")}</label>
            <input
              id="identifier"
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all"
              placeholder={t('emailPlaceholder')}
              {...register('identifier')}
            />
            {errors.identifier && <p className="mt-1 text-sm text-red-500">{translateMessage(errors.identifier.message ?? '', "Auth", t)}</p>}
          </div>

          <div className="space-y-1">
            <label htmlFor="password" className="text-sm font-semibold text-gray-600 px-1 font-serif">
              {t("password")}</label>
            <div className="relative">
              <Lock className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="••••••••"
                className="w-full ps-12 pe-12 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-loly-pink outline-none transition-all bg-gray-50/50 text-start"
                {...register('password')}
              />
              <button
                suppressHydrationWarning
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-loly-pink transition-colors"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-sm text-red-500">{translateMessage(errors.password.message ?? '', "Auth", t)}</p>}
            <Link href="/forgetpass" className="text-sm text-loly-pink hover:underline font-serif">
              {t("forgotYourPassword")}</Link>
          </div>

          {errors.root && <p className="text-sm text-red-500 text-center">{translateMessage(errors.root.message ?? '', "Auth", t)}</p>}

          <button
            type="submit"
            disabled={isPending}
            suppressHydrationWarning
            className="w-full bg-loly-pink text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all font-serif disabled:opacity-60"
          >
            {isPending ? t("loggingIn") : t("login")}
          </button>
        </form>
         {/* <GoogleButton /> */}

        <Link
          href="/signup"
          className="block w-full text-center bg-loly-blue text-white font-bold py-3 rounded-xl shadow-lg hover:-translate-y-0.5 active:scale-95 transition-all mt-4 font-serif"
        >
          {t("donTHaveAnAccountSignUp")}</Link>
      </div>
    </div>
  );
};

export default LoginForm;
