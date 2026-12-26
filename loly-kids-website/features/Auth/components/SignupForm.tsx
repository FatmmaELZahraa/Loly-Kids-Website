'use client';

import { useTranslations } from 'next-intl';
import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Eye, EyeOff } from 'lucide-react';
import { Link } from '../../../i18n/navigation';
import { toast } from 'sonner';

import { registerSchema } from '../schemas/register';
import type { RegisterRequest } from '../auth.types';
import { useRegister } from '../hooks/useRegister';
import { toError } from '../../../lib/errors';
import LolyLogo from '../../../components/LolyLogo';
import { translateMessage } from "../../../i18n/translate-message";


interface SignupFormProps {
  isOpen: boolean;
  onClose: () => void;
  isPage?: boolean;
}

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all';

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div className="text-start">
      <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-1 font-serif">{label}</span>
        {children}
      </label>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

const SignupForm = ({ isOpen, onClose, isPage = false }: SignupFormProps) => {
  const t = useTranslations("Auth");
  const [showPassword, setShowPassword] = useState(false);
  const {
  register,
  handleSubmit,
  setError,
  formState: { errors },
} = useForm<RegisterRequest>({
  resolver: zodResolver(registerSchema),
  defaultValues: {
    fullName: '', email: '', password: '', phone: '',
    countryCode: 'EG', gender: 1, birthDate: '',
  },
});

const { mutate, isPending } = useRegister(setError);

if (!isPage && !isOpen) return null;

const onSubmit = handleSubmit((values) => mutate(values));

  return (
    <div

      className={
        isPage
          ? 'w-full flex items-center justify-center p-4 bg-gray-50 min-h-screen'
          : 'fixed inset-0 z-50 flex justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto'
      }
    >
      <div className="relative bg-white p-8 rounded-2xl shadow-2xl w-full md:w-[50%] border-t-8 border-loly-pink my-auto">
        {!isPage && (
          <button type="button" onClick={onClose} aria-label={t("close")}
            className="absolute top-4 end-4 text-gray-400 hover:text-gray-600 text-xl font-bold">
            ✕
          </button>
        )}

        <div className="text-center mb-6"><LolyLogo /></div>

        <form className="space-y-4 " onSubmit={onSubmit} noValidate>
          <Field label={t("fullName")} error={errors.fullName?.message && (translateMessage(errors.fullName.message ?? '', "Auth", t))}>
            <input className={inputClass} placeholder={t('namePlaceholder')} {...register('fullName')} />
          </Field>

          <Field label={t("emailAddress")} error={errors.email?.message && (translateMessage(errors.email.message ?? '', "Auth", t))}>
            <input type="email" className={inputClass} placeholder={t('emailPlaceholder')} {...register('email')} />
          </Field>

          <div className="grid grid-cols-[6rem_1fr] gap-2">
           <Field label={t("country")} error={errors.countryCode?.message && (translateMessage(errors.countryCode.message ?? '', "Auth", t))}>
          <select className={inputClass} {...register('countryCode')}>
            <option value="EG">EG</option>
          </select>
        </Field>
            <Field label={t("phoneNumber")} error={errors.phone?.message && (translateMessage(errors.phone.message ?? '', "Auth", t))}>
              <input type="tel" className={inputClass} placeholder={t('phonePlaceholder')} {...register('phone')} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Field label={t("gender")} error={errors.gender?.message && (translateMessage(errors.gender.message ?? '', "Auth", t))}>
              <select className={inputClass} {...register('gender', { valueAsNumber: true })}>
                <option value={0}>{t("male")}</option>
                <option value={1}>{t("female")}</option>
              </select>
            </Field>
            <Field label={t("birthDate")} error={errors.birthDate?.message && (translateMessage(errors.birthDate.message ?? '', "Auth", t))}>
              <input type="date" className={inputClass} {...register('birthDate')} />
            </Field>
          </div>

          <div className="text-start">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1 font-serif">
              {t("password")}</label>
            <div className="relative">
              <Lock className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input id="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••"
                className={`${inputClass} ps-12 pe-12`} {...register('password')} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? t("hidePassword") : t("showPassword")}
                className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-loly-pink">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-500">{translateMessage(errors.password.message ?? '', "Auth", t)}</p>}
          </div>

          {errors.root && <p className="text-sm text-red-500 text-center">{translateMessage(errors.root.message ?? '', "Auth", t)}</p>}

          <button type="submit" disabled={isPending} suppressHydrationWarning
            className="w-full bg-loly-pink text-white font-bold py-3 rounded-xl shadow-lg mt-6 font-serif disabled:opacity-60">
            {isPending ? t("creating") : t("createAccount")}
          </button>
        </form>

        <Link href="/login"
          className="block w-full text-center bg-loly-blue text-white font-bold py-3 rounded-xl shadow-lg mt-4 font-serif">
          {t("alreadyHaveAnAccountLogin")}</Link>
      </div>
    </div>
  );
};

export default SignupForm;
