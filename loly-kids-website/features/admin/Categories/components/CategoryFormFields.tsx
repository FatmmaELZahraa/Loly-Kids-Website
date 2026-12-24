import type { InputHTMLAttributes, SelectHTMLAttributes } from 'react';
import type { AdminCategory } from '../categories.types';
import CategoryField, { inputClass } from './CategoryField';

type CategoryFieldName =
  | 'name'
  | 'slug'
  | 'parentCategoryId'
  | 'requiresSize'
  | 'requiresColor'
  | 'isActive';

type CategoryFieldErrors = Partial<
  Record<'name' | 'slug' | 'parentCategoryId', string | undefined>
>;

type CategoryFormFieldsProps = {
  categories: AdminCategory[];
  categoryId?: string;
  withActive?: boolean;
  register: (name: CategoryFieldName) =>
    | InputHTMLAttributes<HTMLInputElement>
    | SelectHTMLAttributes<HTMLSelectElement>;
  errors: CategoryFieldErrors;
};

export default function CategoryFormFields({
  categories,
  categoryId,
  withActive = false,
  register,
  errors,
}: CategoryFormFieldsProps) {
  function isDescendant(candidateId: string) {
    let parentId = categories.find(
      (item) => item.id === candidateId
    )?.parentCategoryId;

    const visited = new Set<string>();

    while (parentId && !visited.has(parentId)) {
      if (parentId === categoryId) {
        return true;
      }

      visited.add(parentId);

      parentId =
        categories.find((item) => item.id === parentId)
          ?.parentCategoryId ?? null;
    }

    return false;
  }

  const parentOptions = categories.filter(
    (item) => item.id !== categoryId && !isDescendant(item.id)
  );

  return (
    <div className="space-y-5">
      <CategoryField
        label="Category name"
        error={errors.name}
        {...(register('name') as InputHTMLAttributes<HTMLInputElement>)}
      />

      <CategoryField
        label="Slug"
        placeholder="e.g. baby-clothes"
        error={errors.slug}
        {...(register('slug') as InputHTMLAttributes<HTMLInputElement>)}
      />

      <div className="space-y-1">
        <label
          htmlFor="category-parent"
          className="px-2 text-[10px] font-bold uppercase text-gray-400"
        >
          Parent category
        </label>

        <select
          id="category-parent"
          className={inputClass}
          {...(register('parentCategoryId') as SelectHTMLAttributes<HTMLSelectElement>)}
        >
          <option value="">No Parent Category</option>

          {parentOptions.map((item) => (
            <option key={item.id} value={item.id}>
              {item.name}
            </option>
          ))}
        </select>

        {errors.parentCategoryId && (
          <p className="px-2 text-xs text-red-500">
            {errors.parentCategoryId}
          </p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          {...(register('requiresSize') as InputHTMLAttributes<HTMLInputElement>)}
        />
        Requires size
      </label>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          {...(register('requiresColor') as InputHTMLAttributes<HTMLInputElement>)}
        />
        Requires color
      </label>

      {withActive && (
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            {...(register('isActive') as InputHTMLAttributes<HTMLInputElement>)}
          />
          Active
        </label>
      )}
    </div>
  );
}