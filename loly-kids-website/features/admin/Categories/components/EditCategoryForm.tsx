import { zodResolver } from '@hookform/resolvers/zod';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
} from '@mui/material';
import { useForm } from 'react-hook-form';

import type { AdminCategory } from '../categories.types';
import { useCreateCategory } from '../hooks/useCreateCategory';
import { useUpdateCategory } from '../hooks/useUpdateCategory';
import {
  createCategorySchema,
  updateCategorySchema,
  type CreateCategoryValues,
  type UpdateCategoryValues,
} from '../schemas/category';

import CategoryFormFields from './CategoryFormFields';
import { CategoryFormDialogProps } from './CategoryFormDialog';
export function EditCategoryForm({
  categories,
  category,
  onClose,
}: CategoryFormDialogProps & { category: AdminCategory }) {
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<UpdateCategoryValues>({
    resolver: zodResolver(updateCategorySchema),
    defaultValues: {
      name: category.name,
      slug: category.slug,
      parentCategoryId: category.parentCategoryId,
      requiresSize: category.requiresSize,
      requiresColor: category.requiresColor,
      isActive: category.isActive,
    },
  });

  const { mutate, isPending } = useUpdateCategory(setError);

  const onSubmit = handleSubmit((values) => {
    mutate(
      {
        id: category.id,
        body: values,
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
      <form onSubmit={onSubmit} noValidate dir="ltr">
        <DialogTitle>Edit Category</DialogTitle>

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
              name: errors.name?.message,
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
            Cancel
          </button>

          <button
            type="submit"
            disabled={isPending}
            className="rounded-2xl bg-gray-900 px-6 py-3 font-bold text-white disabled:opacity-60"
          >
            {isPending ? 'Saving...' : 'Save Changes'}
          </button>
        </DialogActions>
      </form>
    </Dialog>
  );
}