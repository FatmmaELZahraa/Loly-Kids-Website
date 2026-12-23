'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import Link from 'next/link';
import { Mail, ArrowLeft, CheckCircle2 } from 'lucide-react';
import { forgotPasswordSchema, ForgotPasswordValues } from '../schemas/forgot-password';
import { useForgotPassword } from '../hooks/useForgotPassword';
import LolyLogo from '../../../components/LolyLogo';



export default function ForgotPassword() {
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
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4" dir="ltr">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border-t-8 border-loly-sky p-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center mb-8">
          <LolyLogo />
        </div>

        {!isSuccess ? (
          <div className="animate-in slide-in-from-right-4 duration-500">
            <h2 className="text-2xl font-bold text-gray-800 mb-2 font-serif">Forgot Password?</h2>
            <p className="text-gray-500 text-sm mb-6">
              No worries! Enter your email or phone and we&apos;ll send you a reset link.
            </p>

            <form onSubmit={onSubmit} noValidate className="space-y-5">
              <div className="text-left">
                <label htmlFor="identifier" className="block text-sm font-semibold text-gray-600 mb-1 px-1">
                  Email or Phone
                </label>
                <div className="relative">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <input
                    id="identifier"
                    type="text"
                    placeholder="example@gmail.com"
                    className="w-full pl-12 pr-4 py-3 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-loly-sky outline-none transition-all bg-gray-50/50"
                    {...register('identifier')}
                  />
                </div>
                {errors.identifier && <p className="mt-1 text-sm text-red-500">{errors.identifier.message}</p>}
              </div>

              {errors.root && <p className="text-sm text-red-500 text-center">{errors.root.message}</p>}

              <button
                type="submit"
                disabled={isPending}
                className="w-full bg-loly-sky text-white font-bold py-3.5 rounded-2xl shadow-lg shadow-loly-sky/20 hover:bg-loly-blue hover:-translate-y-0.5 active:scale-95 transition-all disabled:opacity-60"
              >
                {isPending ? 'Sending...' : 'Send Reset Link'}
              </button>
            </form>

            <div className="mt-8 text-center">
              <Link href="/login" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-loly-sky transition-colors">
                <ArrowLeft size={16} /> Back to Login
              </Link>
            </div>
          </div>
        ) : (
          <div className="text-center animate-in slide-in-from-bottom-4 duration-500">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-green-50 text-green-500 rounded-full mb-6">
              <CheckCircle2 size={48} />
            </div>
            <h2 className="text-2xl font-bold text-gray-800 mb-3 font-serif">Check Your Messages</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              If an account exists, a reset link was sent to <br />
              <span className="font-bold text-gray-800">{variables?.identifier}</span>
            </p>
            <button type="button" onClick={() => reset()} className="text-loly-sky font-bold hover:underline">
              Try another email or phone
            </button>
          </div>
        )}
      </div>
    </div>
  );
}