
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
import { useUpdateCategory } from '../hooks/useUpdateCategory';
import {
  updateCategorySchema,
  type UpdateCategoryValues,
} from '../schemas/category';

import CategoryFormFields from './CategoryFormFields';
import { CategoryFormDialogProps } from './CategoryFormDialog';
export function EditCategoryForm({
  categories,
  category,
  onClose,
}: CategoryFormDialogProps & { category: AdminCategory }) {
  const t = useTranslations("AdminCategories");
  const {
    register,
    control,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<UpdateCategoryValues>({
    resolver: zodResolver(updateCategorySchema),
    defaultValues: {
      sourceLanguage: category.sourceLanguage ?? 'ar',
      nameAr: category.nameAr ?? (category.sourceLanguage === 'ar' || !category.sourceLanguage ? category.name : ''),
      nameEn: category.nameEn ?? (category.sourceLanguage === 'en' ? category.name : ''),
      slug: category.slug,
      parentCategoryId: category.parentCategoryId,
      requiresSize: category.requiresSize,
      requiresColor: category.requiresColor,
      isActive: category.isActive,
    },
  });
  const sourceLanguage = useWatch({ control, name: 'sourceLanguage' });

  const { mutate, isPending } = useUpdateCategory(setError);

  const onSubmit = handleSubmit((values) => {
    mutate(
      {
        id: category.id,
        values,
      },
      {
        onSuccess: onClose,
      }
    );
  });

  return (
    <Dialog
      open
      onClose={isPending ? undefined : onClose}
      fullWidth
      maxWidth="sm"
    >
      <form onSubmit={onSubmit} noValidate dir={sourceLanguage === 'ar' ? 'rtl' : 'ltr'}>
        <DialogTitle>{t("editCategory")}</DialogTitle>

        <DialogContent dividers>
          <CategoryFormFields
            categories={categories}
            categoryId={category.id}
            withActive
            register={(name) =>
              register(name as keyof UpdateCategoryValues, {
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
            {isPending ? t("saving") : t("saveChanges")}
          </button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
