'use client';

import type { Category } from '../categories.types';
import { useDeleteCategory } from '../hooks/useDeleteCategory';

type DeleteCategoryDialogProps = {
  category: Category;
  onClose: () => void;
};

export default function DeleteCategoryDialog({
  category,
  onClose,
}: DeleteCategoryDialogProps) {
  const mutation = useDeleteCategory();

  async function handleDelete() {
    try {
      await mutation.mutateAsync(category.id);
      onClose();
    } catch {
      // The mutation cache displays the request error.
    }
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="delete-category-title"
        className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl"
      >
        <h2
          id="delete-category-title"
          className="font-serif text-xl font-bold text-gray-800"
        >
          Delete category?
        </h2>
        <p className="mt-2 text-sm leading-6 text-gray-500">
          This will permanently delete{' '}
          <strong className="text-gray-700">{category.name}</strong>.
        </p>

        <div className="mt-7 flex gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={mutation.isPending}
            className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50 disabled:opacity-60"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => void handleDelete()}
            disabled={mutation.isPending}
            className="flex-1 rounded-xl bg-red-500 py-3 font-bold text-white hover:bg-red-600 disabled:opacity-60"
          >
            {mutation.isPending ? 'Deleting…' : 'Delete category'}
          </button>
        </div>
      </section>
    </div>
  );
}
