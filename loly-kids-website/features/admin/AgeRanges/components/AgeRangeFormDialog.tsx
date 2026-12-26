'use client';


import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { X } from 'lucide-react';
import type { AgeRange } from '../age-ranges.types';
import { createAgeRangeSchema, updateAgeRangeSchema, type CreateAgeRangeValues, type UpdateAgeRangeValues } from '../schemas/age-range';
import { useCreateAgeRange } from '../hooks/useCreateAgeRange';
import { useUpdateAgeRange } from '../hooks/useUpdateAgeRange';
import { translateMessage } from "../../../../i18n/translate-message";


interface DialogProps {
  onClose: () => void;
  range?: AgeRange;
}

function DialogFrame({ title, onClose, children }: { title: string; onClose: () => void; children: React.ReactNode }) {
  const t = useTranslations("AdminAgeRanges");
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-sm" onMouseDown={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <section role="dialog" aria-modal="true" aria-labelledby="age-range-dialog-title" className="w-full max-w-xl overflow-hidden rounded-[2rem] bg-white shadow-2xl">
        <header className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-7 py-5">
          <div>
            <h2 id="age-range-dialog-title" className="mt-1 font-serif text-xl font-bold text-loly-rose">{title}</h2></div>
          <button type="button" onClick={onClose} aria-label={t("closeDialog")} className="rounded-full bg-white p-2.5 text-gray-400 shadow-sm transition hover:text-loly-rose"><X size={18} /></button>
        </header>
        {children}
      </section>
    </div>
  );
}

function RangeFields({ register, errors }: {
  register: (name: 'name' | 'minimumMonths' | 'maximumMonths') => React.InputHTMLAttributes<HTMLInputElement>;
  errors: Partial<Record<'name' | 'minimumMonths' | 'maximumMonths', string | undefined>>;
}) {
  const t = useTranslations("AdminAgeRanges");
  return (
    <>
      <div>
        <label htmlFor="age-range-name" className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-400">{t("displayName")}</label>
        <input id="age-range-name" {...register('name')} placeholder={t("exampleNewborn")} className="w-full rounded-xl bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:ring-2 focus:ring-loly-sky" />
        {errors.name && <p className="mt-1 text-sm text-red-500">{translateMessage(errors.name, "AdminAgeRanges", t)}</p>}
      </div>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="age-range-min" className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-400">{t("minimumMonths")}</label>
          <input id="age-range-min" type="number" min={0} {...register('minimumMonths')} className="w-full rounded-xl bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:ring-2 focus:ring-loly-sky" />
          {errors.minimumMonths && <p className="mt-1 text-sm text-red-500">{translateMessage(errors.minimumMonths, "AdminAgeRanges", t)}</p>}
        </div>
        <div>
          <label htmlFor="age-range-max" className="mb-2 block text-xs font-bold uppercase tracking-widest text-gray-400">{t("maximumMonths")}</label>
          <input id="age-range-max" type="number" min={0} {...register('maximumMonths')} className="w-full rounded-xl bg-gray-50 px-4 py-3 text-gray-800 outline-none transition focus:ring-2 focus:ring-loly-sky" />
          {errors.maximumMonths && <p className="mt-1 text-sm text-red-500">{translateMessage(errors.maximumMonths, "AdminAgeRanges", t)}</p>}
        </div>
      </div>
    </>
  );
}

function CreateAgeRangeDialog({ onClose }: DialogProps) {
  const t = useTranslations("AdminAgeRanges");
  const { register,
    handleSubmit,
    setError,
    formState: { errors }} = useForm<CreateAgeRangeValues>({ resolver: zodResolver(createAgeRangeSchema), defaultValues: { name: '', minimumMonths: 0, maximumMonths: 0 } });
  const {mutate,isPending} = useCreateAgeRange(setError);
  const onSubmit = handleSubmit(async (values) => {
        mutate(values, { onSuccess: onClose });
     
  });

  return (
    <DialogFrame title={t("addAgeRange")} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-5 p-7">
        <RangeFields register={(name) => register(name, { valueAsNumber: name !== 'name' })} errors={{ name:errors.name?.message, minimumMonths: errors.minimumMonths?.message, maximumMonths:errors.maximumMonths?.message }} />
        <div className="flex gap-3 border-t border-gray-100 pt-5">
          <button type="button" onClick={onClose} className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50">{t("cancel")}</button>
          <button type="submit" disabled={isPending} className="flex-1 rounded-xl bg-loly-sky py-3 font-bold text-white transition hover:bg-gray-800 disabled:opacity-60">{isPending ? t("saving") : t("addAgeRange")}</button>
        </div>
      </form>
    </DialogFrame>
  );
}

function EditAgeRangeDialog({ range, onClose }: DialogProps & { range: AgeRange }) {
  const t = useTranslations("AdminAgeRanges");
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<UpdateAgeRangeValues>({
    resolver: zodResolver(updateAgeRangeSchema),
    defaultValues: {
      name: range.name,
      minimumMonths: range.minimumMonths,
      maximumMonths: range.maximumMonths,
      isActive: range.isActive,
    },
  });

  const { mutate, isPending } = useUpdateAgeRange(setError);

  const onSubmit = handleSubmit((values) => {
    mutate(
      { id: range.id, body: values },
      {
        onSuccess: () => {
          onClose();
        },
      }
    );
  });

  return (
    <DialogFrame title={t("editAgeRange")} onClose={onClose}>
      <form onSubmit={onSubmit} className="space-y-5 p-7">
        <RangeFields
          register={(name) =>
            register(name, { valueAsNumber: name !== 'name' })
          }
          errors={{
            name: errors.name?.message,
            minimumMonths: errors.minimumMonths?.message,
            maximumMonths: errors.maximumMonths?.message,
          }}
        />

        <label className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-600">
          <input
            type="checkbox"
            {...register('isActive')}
            className="h-4 w-4 accent-loly-sky"
          />
          {t("active")}</label>

        <div className="flex gap-3 border-t border-gray-100 pt-5">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50"
          >
            {t("cancel")}</button>

          <button
            type="submit"
            disabled={isPending}
            className="flex-1 rounded-xl bg-loly-sky py-3 font-bold text-white transition hover:bg-gray-800 disabled:opacity-60"
          >
            {isPending ? t("saving") : t("saveChanges")}
          </button>
        </div>
      </form>
    </DialogFrame>
  );
}

export default function AgeRangeFormDialog({ onClose, range }: DialogProps) {
  return range ? <EditAgeRangeDialog range={range} onClose={onClose} /> : <CreateAgeRangeDialog onClose={onClose} />;
}
