
import { useTranslations } from 'next-intl';

import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import { useForm, useWatch } from 'react-hook-form';

import type { AdminCategory } from '../categories.types';
import { useCreateCategory } from '../hooks/useCreateCategory';
import { useUpdateCategory } from '../hooks/useUpdateCategory';
import {
  createCategorySchema,
  type CreateCategoryValues,
} from '../schemas/category';

import CategoryFormFields from './CategoryFormFields';
import { CategoryFormDialogProps } from './CategoryFormDialog';
export function CreateCategoryForm({
  categories,
  onClose,
}: CategoryFormDialogProps) {
  const t = useTranslations("AdminCategories");
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<CreateCategoryValues>({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      sourceLanguage: 'ar',
      nameAr: '',
      nameEn: '',
      slug: '',
      parentCategoryId: null,
      requiresSize: false,
      requiresColor: false,
    },
  });
  const sourceLanguage = useWatch({ control, name: 'sourceLanguage' });

  const { mutate, isPending } = useCreateCategory(setError);

  const onSubmit = handleSubmit((values) => {
    mutate(values, {
      onSuccess: onClose,
    });
  });

  return (
    <Dialog
      open
      onClose={isPending ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <form onSubmit={onSubmit} noValidate dir={sourceLanguage === 'ar' ? 'rtl' : 'ltr'}>
        <DialogTitle>{t("addNewCategory")}</DialogTitle>

        <DialogContent dividers>
          <CategoryFormFields
            categories={categories}
            register={(name) =>
              register(name as keyof CreateCategoryValues, {
                ...(name === 'parentCategoryId'
                  ? {
                      setValueAs: (value) => value || null,
                    }
                  : {}),
              })
            }
            errors={{
              nameAr: errors.nameAr?.message,
              nameEn: errors.nameEn?.message,
              slug: errors.slug?.message,
              parentCategoryId: errors.parentCategoryId?.message,
            }}
          />
        </DialogContent>

        <DialogActions>
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="px-6 py-3 font-bold text-gray-400"
          >
            {t("cancel")}</button>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-2xl bg-gray-900 px-6 py-3 font-bold text-white disabled:opacity-60"
          >
            {isPending ? t("saving") : t("addCategory")}
          </button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
