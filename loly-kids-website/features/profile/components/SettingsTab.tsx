'use client';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { useChangeEmail } from '../hooks/useChangeEmail';
import { useChangePassword } from '../hooks/useChangePassword';
import { useUpdateMe } from '../hooks/useUpdateMe';
import { useUpdatePhone } from '../hooks/useUpdatePhone';
import type { CurrentUser } from '../profile.types';
import { settingsSchema, type SettingsValues } from '../schemas/settings-schema';
import { GENDERS } from '../utils/genders';

const inputClass =
  'w-full bg-gray-50 border border-loly-blue/30 rounded-full px-4 py-2 md:py-2.5 focus:border-loly-sky outline-none transition-all text-sm text-left placeholder:text-left';
const labelClass = 'text-xs md:text-sm font-semibold text-gray-600 block px-1 text-left';

const Error = ({ message }: { message?: string }) =>
  message ? <p className="text-xs text-red-500 px-1">{message}</p> : null;

export default function SettingsTab({ user }: { user: CurrentUser }) {
  const {
    register, handleSubmit, setError, resetField,
    formState: { errors, dirtyFields, isSubmitting },
  } = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema(user)),
    defaultValues: {
      fullName: user.fullName ?? '',
      phone: user.phone ?? '',
      newEmail: user.email ?? '',
      newPassword: '',
      currentPassword: '',
    },
  });

  const updateMe = useUpdateMe(setError);
  const updatePhone = useUpdatePhone(setError);
  const changeEmail = useChangeEmail(setError);
  const changePassword = useChangePassword(setError);

  const onSubmit = handleSubmit(async (v) => {
    const userId = user.id;
    if (!dirtyFields.fullName && !dirtyFields.phone && !dirtyFields.newEmail && !dirtyFields.newPassword) {
      toast.info('No changes to save');
      return;
    }

    try {
      if (dirtyFields.fullName) {
        // this endpoint also needs gender and birthDate, so send the current ones
        const gender = GENDERS.find((g) => g.label === user.gender)?.value;
        if (gender === undefined) {
          setError('root', { message: 'Could not read your gender' });
          return;
        }
        await updateMe.mutateAsync({
          userId,
          fullName: v.fullName,
          gender,
          birthDate: user.birthDate?.slice(0, 10) ?? null,
        });
        resetField('fullName', { defaultValue: v.fullName });
      }

      if (dirtyFields.phone) {
        await updatePhone.mutateAsync({
          userId,
          phone: v.phone,
          countryCode: 'EG',
          currentPassword: v.currentPassword || null,
        });
        resetField('phone', { defaultValue: v.phone });
      }

      if (dirtyFields.newEmail) {
        await changeEmail.mutateAsync({ userId, newEmail: v.newEmail, currentPassword: v.currentPassword });
        resetField('newEmail'); // old email stays until it is confirmed
      }

      // last, because it changes the current password
      if (dirtyFields.newPassword) {
        await changePassword.mutateAsync({ userId, currentPassword: v.currentPassword, newPassword: v.newPassword });
        resetField('newPassword');
      }

      resetField('currentPassword');
    } catch {
      // the hooks already show the error
    }
  });

  return (
    <div className="animate-in fade-in slide-in-from-bottom-4 md:slide-in-from-left-4 duration-500">
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 font-serif text-left">Account Settings</h3>
      <form onSubmit={onSubmit} noValidate className="space-y-4 md:space-y-6 w-full max-w-2xl text-left">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1 md:space-y-2">
            <label className={labelClass}>Full Name</label>
            <input type="text" placeholder="Enter full name" className={inputClass} {...register('fullName')} />
            <Error message={errors.fullName?.message} />
          </div>
          <div className="space-y-1 md:space-y-2">
            <label className={labelClass}>Phone Number</label>
            <input type="tel" placeholder="01xxxxxxxxx" className={inputClass} {...register('phone')} />
            <Error message={errors.phone?.message} />
          </div>
        </div>
        <div className="space-y-1 md:space-y-2">
          <label className={labelClass}>Email Address</label>
          <input type="email" placeholder="email@example.com" className={inputClass} {...register('newEmail')} />
          <Error message={errors.newEmail?.message} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="space-y-1 md:space-y-2">
            <label className={labelClass}>New Password</label>
            <input type="password" autoComplete="new-password" placeholder="********" className={inputClass} {...register('newPassword')} />
            <Error message={errors.newPassword?.message} />
          </div>
          <div className="space-y-1 md:space-y-2">
            <label className={labelClass}>Current Password</label>
            <input type="password" autoComplete="current-password" placeholder="********" className={inputClass} {...register('currentPassword')} />
            <Error message={errors.currentPassword?.message} />
          </div>
        </div>
        <Error message={errors.root?.message} />
        <div className="pt-4">
          <button disabled={isSubmitting} className="w-full md:w-auto bg-loly-pink text-white px-10 py-3 rounded-full font-bold shadow-xl hover:scale-105 transition-all text-sm disabled:opacity-60">
            {isSubmitting ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
}