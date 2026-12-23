'use client';
import { useState, type ReactNode } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Lock, Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { toast } from 'sonner';

import { registerSchema } from '../schemas/register';
import type { RegisterRequest } from '../auth.types';
import { useRegister } from '../hooks/useRegister';
import { toError } from '../../../lib/errors';
import LolyLogo from '../../../components/LolyLogo';

interface SignupFormProps {
  isOpen: boolean;
  onClose: () => void;
  isPage?: boolean;
}

const inputClass =
  'w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-loly-blue outline-none transition-all';

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <div className="text-left">
      <label className="block">
        <span className="block text-sm font-medium text-gray-700 mb-1 font-serif">{label}</span>
        {children}
      </label>
      {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}

const SignupForm = ({ isOpen, onClose, isPage = false }: SignupFormProps) => {
  const router = useRouter();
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
      dir="ltr"
      className={
        isPage
          ? 'w-full flex items-center justify-center p-4 bg-gray-50 min-h-screen'
          : 'fixed inset-0 z-50 flex justify-center bg-black/50 backdrop-blur-sm p-4 overflow-y-auto'
      }
    >
      <div className="relative bg-white p-8 rounded-2xl shadow-2xl w-full md:w-[50%] border-t-8 border-loly-pink my-auto">
        {!isPage && (
          <button type="button" onClick={onClose} aria-label="Close"
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 text-xl font-bold">
            ✕
          </button>
        )}

        <div className="text-center mb-6"><LolyLogo /></div>

        <form className="space-y-4 " onSubmit={onSubmit} noValidate>
          <Field label="Full Name" error={errors.fullName?.message}>
            <input className={inputClass} placeholder="John Doe" {...register('fullName')} />
          </Field>

          <Field label="Email Address" error={errors.email?.message}>
            <input type="email" className={inputClass} placeholder="example@gmail.com" {...register('email')} />
          </Field>

          <div className="grid grid-cols-[6rem_1fr] gap-2">
           <Field label="Country" error={errors.countryCode?.message}>
          <select className={inputClass} {...register('countryCode')}>
            <option value="EG">EG</option>
          </select>
        </Field>
            <Field label="Phone Number" error={errors.phone?.message}>
              <input type="tel" className={inputClass} placeholder="01068123456" {...register('phone')} />
            </Field>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Field label="Gender" error={errors.gender?.message}>
              <select className={inputClass} {...register('gender', { valueAsNumber: true })}>
                <option value={0}>Male</option>
                <option value={1}>Female</option>
              </select>
            </Field>
            <Field label="Birth Date" error={errors.birthDate?.message}>
              <input type="date" className={inputClass} {...register('birthDate')} />
            </Field>
          </div>

          <div className="text-left">
            <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-1 font-serif">
              Password
            </label>
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input id="password" type={showPassword ? 'text' : 'password'} placeholder="••••••••"
                className={`${inputClass} pl-12 pr-12`} {...register('password')} />
              <button type="button" onClick={() => setShowPassword(!showPassword)}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-loly-pink">
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="mt-1 text-sm text-red-500">{errors.password.message}</p>}
          </div>

          {errors.root && <p className="text-sm text-red-500 text-center">{errors.root.message}</p>}

          <button type="submit" disabled={isPending} suppressHydrationWarning
            className="w-full bg-loly-pink text-white font-bold py-3 rounded-xl shadow-lg mt-6 font-serif disabled:opacity-60">
            {isPending ? 'Creating...' : 'Create Account'}
          </button>
        </form>

        <Link href="/login"
          className="block w-full text-center bg-loly-blue text-white font-bold py-3 rounded-xl shadow-lg mt-4 font-serif">
          Already have an account? Login
        </Link>
      </div>
    </div>
  );
};

export default SignupForm;