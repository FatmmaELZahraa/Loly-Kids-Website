'use client';


import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Link } from '../../../i18n/navigation';
import {
  LockKeyhole,
  Lock,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
} from 'lucide-react';

import { useResetPassword } from '../hooks/useResetPassword';
import {
  resetPasswordSchema,
  type ResetPasswordValues,
} from '../schemas/reset-password';
import LolyLogo from '../../../components/LolyLogo';
import { translateMessage } from "../../../i18n/translate-message";


export default function ResetPasswordForm({ token }: { token?: string }) {
  const t = useTranslations("Auth");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(resetPasswordSchema),
    defaultValues: {
      newPassword: '',
      confirmPassword: '',
    },
  });

  const { mutate, isPending, isSuccess } = useResetPassword(setError);

  const onSubmit = handleSubmit(({ newPassword }) => {
    if (!token) return;
    mutate({ token, newPassword });
  });

  if (!token) {
    return (
      <div
        className="min-h-screen bg-gray-50 flex items-center justify-center p-4"

      >
        <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border-t-8 border-red-400 p-8 text-center">
          <div className="mb-8">
            <LolyLogo />
          </div>

          <div className="inline-flex items-center justify-center w-20 h-20 bg-red-50 text-red-500 rounded-full mb-6">
            <LockKeyhole size={40} />
          </div>

          <h2 className="text-2xl font-bold text-gray-800 mb-3 font-serif">
            {t("invalidResetLink")}</h2>

          <p className="text-gray-500 text-sm mb-8">
            {t("invalidResetLink2")}</p>

          <Link
            href="/forgot-password"
            className="inline-flex items-center justify-center w-full bg-loly-sky text-white font-bold py-3.5 rounded-2xl hover:bg-loly-blue transition-all"
          >
            {t("requestNewLink")}</Link>
        </div>
      </div>
    );
  }

  return (
    <div
      className="min-h-screen bg-gray-50 flex items-center justify-center p-4"

    >
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border-t-8 border-loly-sky p-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-8">
          <LolyLogo />
        </div>

        {!isSuccess ? (
          <div className="animate-in slide-in-from-end-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 font-serif">
              {t("resetPassword")}</h2>

            <p className="text-gray-500 text-sm mb-6">
              {t("newPasswordInstructions")}</p>

            <form onSubmit={onSubmit} noValidate className="space-y-5">
              {/* New Password */}
              <div className="text-start">
                <label
                  htmlFor="newPassword"
                  className="block text-sm font-semibold text-gray-600 mb-1 px-1"
                >
                  {t("newPassword")}</label>

                <div className="relative">
                  <Lock className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />

                  <input
                    id="newPassword"
                    type={showPassword ? 'text' : 'password'}
                    placeholder={t("enterYourNewPassword")}
                    className="w-full ps-12 pe-12 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-loly-sky outline-none transition-all bg-gray-50/50"
                    {...register('newPassword')}
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword((prev) => !prev)}
                    className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-loly-sky transition-colors"
                    aria-label={
                      showPassword ? t("hidePassword") : t("showPassword")
                    }
                  >
                    {showPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>

                {errors.newPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {translateMessage(errors.newPassword.message ?? '', "Auth", t)}
                  </p>
                )}
              </div>

              {/* Confirm Password */}
              <div className="text-start">
                <label
                  htmlFor="confirmPassword"
                  className="block text-sm font-semibold text-gray-600 mb-1 px-1"
                >
                  {t("confirmPassword")}</label>

                <div className="relative">
                  <LockKeyhole className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? 'text' : 'password'}
                    placeholder={t("confirmYourNewPassword")}
                    className="w-full ps-12 pe-12 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-loly-sky outline-none transition-all bg-gray-50/50"
                    {...register('confirmPassword')}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword((prev) => !prev)
                    }
                    className="absolute end-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-loly-sky transition-colors"
                    aria-label={
                      showConfirmPassword
                        ? t("hidePassword")
                        : t("showPassword")
                    }
                  >
                    {showConfirmPassword ? (
                      <EyeOff size={20} />
                    ) : (
                      <Eye size={20} />
                    )}
                  </button>
                </div>

                {errors.confirmPassword && (
                  <p className="mt-1 text-sm text-red-500">
                    {translateMessage(errors.confirmPassword.message ?? '', "Auth", t)}
                  </p>
                )}
              </div>

              {errors.root && (
                <p className="text-sm text-red-500 text-center">
                  {translateMessage(errors.root.message ?? '', "Auth", t)}
                </p>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-loly-sky text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-loly-sky/20 hover:bg-loly-blue hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-60"
              >
                {isPending ? t("saving") : t("resetPassword")}
              </button>
            </form>

            <div className="mt-8 text-center">
              <Link
                href="/login"
                className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-loly-sky transition-colors"
              >
                <ArrowLeft size={16} />
                {t("backToLogin")}</Link>
            </div>
          </div>
        ) : (
          <div className="text-center animate-in slide-in-from-bottom-4 duration-500">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-500 rounded-full mb-6">
              <CheckCircle2 size={48} />
            </div>

            <h2 className="text-2xl font-bold text-gray-800 mb-3 font-serif">
              {t("passwordResetSuccessful")}</h2>

            <p className="text-gray-600 mb-8 leading-relaxed">
              {t("passwordResetSuccess")}</p>

            <Link
              href="/login"
              className="inline-flex items-center justify-center w-full bg-loly-sky text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-loly-sky/20 hover:bg-loly-blue hover:-translate-y-0.5 active:scale-95 transition-all"
            >
              {t("goToLogin")}</Link>
          </div>
        )}
      </div>
    </div>
  );
}
