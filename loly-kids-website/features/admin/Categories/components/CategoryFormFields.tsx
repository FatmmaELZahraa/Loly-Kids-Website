
import { useTranslations } from 'next-intl';
import type { InputHTMLAttributes, SelectHTMLAttributes } from 'react';
import type { AdminCategory } from '../categories.types';
import CategoryField, { inputClass } from './CategoryField';

type CategoryFieldName =
  | 'sourceLanguage'
  | 'nameAr'
  | 'nameEn'
  | 'slug'
  | 'parentCategoryId'
  | 'requiresSize'
  | 'requiresColor'
  | 'isActive';

type CategoryFieldErrors = Partial<
  Record<'nameAr' | 'nameEn' | 'slug' | 'parentCategoryId', string | undefined>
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
  const t = useTranslations("AdminCategories");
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
      <div className="space-y-1">
        <label htmlFor="category-source-language" className="block px-2 text-start text-[10px] font-bold uppercase text-gray-400">
          {t('sourceLanguage')}
        </label>
        <select id="category-source-language" className={inputClass} {...(register('sourceLanguage') as SelectHTMLAttributes<HTMLSelectElement>)}>
          <option value="ar">{t('arabic')}</option>
          <option value="en">{t('english')}</option>
        </select>
      </div>

      <CategoryField
        label={t('arabicCategoryName')}
        error={errors.nameAr}
        dir="rtl"
        {...(register('nameAr') as InputHTMLAttributes<HTMLInputElement>)}
      />

      <CategoryField
        label={t('englishCategoryName')}
        error={errors.nameEn}
        dir="ltr"
        {...(register('nameEn') as InputHTMLAttributes<HTMLInputElement>)}
      />

      <CategoryField
        label={t("slug")}
        placeholder={t("exampleSlug")}
        error={errors.slug}
        {...(register('slug') as InputHTMLAttributes<HTMLInputElement>)}
      />

      <div className="space-y-1">
        <label
          htmlFor="category-parent"
          className="px-2 text-start text-[10px] font-bold uppercase text-gray-400"
        >
          {t("parentCategory")}</label>

        <select
          id="category-parent"
          className={inputClass}
          {...(register('parentCategoryId') as SelectHTMLAttributes<HTMLSelectElement>)}
        >
          <option value="">{t("noParentCategory")}</option>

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
        {t("requiresSize")}</label>

      <label className="flex items-center gap-2 text-sm text-gray-600">
        <input
          type="checkbox"
          {...(register('requiresColor') as InputHTMLAttributes<HTMLInputElement>)}
        />
        {t("requiresColor")}</label>

      {withActive && (
        <label className="flex items-center gap-2 text-sm text-gray-600">
          <input
            type="checkbox"
            {...(register('isActive') as InputHTMLAttributes<HTMLInputElement>)}
          />
          {t("active")}</label>
      )}
    </div>
  );
}
