
// components/ProductFormDialog.tsx
'use client';
import { useLocale, useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useForm, useWatch } from 'react-hook-form';
import { useCreateProduct } from '../hooks/useCreateProduct';
import { useProductOptions } from '../hooks/useProductOptions';
import { productSchema, type ProductValues } from '../schemas/schema';
import CheckboxGroup from './CheckboxGroup';
import Field, { inputClass } from './Field';
import VariantFields, { emptyVariant } from './VariantFields';
import { ProductDetails } from '../../../productDetails/product.types';
import { AdminCategory } from '../../Categories/categories.types';
import { useState } from 'react';
import { useSaveProduct } from '../hooks/useSaveProduct';
import ImagesField from './ImagesField';
import { useAdminProductOptionsAndProduct } from '../hooks/useAdminProduct';
import { AdminProductDetails } from '../products.types';
import { translateMessage } from "../../../../i18n/translate-message";

type Loaded = AdminProductDetails & { isActive: boolean };

const toValues = (p?: Loaded): ProductValues => {
  const sourceLanguage = p?.sourceLanguage ?? 'ar';

  return {
    sourceLanguage,
    nameEn: p?.nameEn || (sourceLanguage === 'en' ? p?.name ?? '' : ''),
    nameAr: p?.nameAr || (sourceLanguage === 'ar' ? p?.name ?? '' : ''),
    descriptionEn: p?.descriptionEn || (sourceLanguage === 'en' ? p?.description ?? '' : ''),
    descriptionAr: p?.descriptionAr || (sourceLanguage === 'ar' ? p?.description ?? '' : ''),
    primaryCategoryId: p?.primaryCategoryId ?? '',
    categoryIds: p?.categoryIds ?? [],
    ageRangeIds: p?.ageRangeIds ?? [],
    basePrice: p?.basePrice ?? 0,
    weightInGrams: p?.weightInGrams ?? 0,
    isDepositRequired: p?.isDepositRequired ?? false,
    depositPrice: p?.depositPrice ?? null,
    requiresCustomDelivery: p?.requiresCustomDelivery ?? false,
    isActive: p?.isActive ?? false,
    variants: p?.variants.map((v) => ({
      variantId: v.id,
      sku: v.sku,
      size: v.size ?? '',
      color: v.color ?? '',
      stockQuantity: v.stockQuantity,
      priceDelta: v.priceDelta,
    })) ?? [emptyVariant],
  };
};

export default function ProductFormDialog({ productId, onClose }: { productId?: string; onClose: () => void }) {
  const t = useTranslations("AdminProducts");
  const { categories, ageRanges, product } = useAdminProductOptionsAndProduct(productId);
  const loading = !categories.data || !ageRanges.data || (productId && !product.data);
  const failed = categories.isError || ageRanges.isError || product.isError;

  if (loading) {
    return (
      <Dialog open onClose={onClose}>
        <DialogContent>{failed ? t("loadError") : t("loading")}</DialogContent>
      </Dialog>
    );
  }
  return <ProductForm product={product.data} categories={categories.data!} ageRanges={ageRanges.data!} onClose={onClose} />;
}
function ProductForm({ product, categories, ageRanges, onClose }: {
  product?: Loaded;
  categories: AdminCategory[];
  ageRanges: { id: string; name: string }[];
  onClose: () => void;
}) {
  const t = useTranslations("AdminProducts");
  const allCategories = categories.filter((c) => c.isActive || c.id === product?.primaryCategoryId);
  console.log("productAdd",product)
  const [original] = useState(() => toValues(product));
  const [files, setFiles] = useState<File[]>([]);
  const [removed, setRemoved] = useState<string[]>([]);

  const { register, control, handleSubmit, setError, formState: { errors } } = useForm<ProductValues>({
    resolver: zodResolver(productSchema(allCategories)),
    defaultValues: original,
  });
  const { mutate, isPending } = useSaveProduct(setError);
  const needsDeposit = useWatch({ control, name: 'isDepositRequired' });
  const sourceLanguage = useWatch({ control, name: 'sourceLanguage' });

  const onSubmit = handleSubmit((values) =>
    mutate(
      {
        values,
        original: product && {
          id: product.id,
          values: original,
          lastSortOrder: Math.max(0, ...product.images.map((i) => i.sortOrder)),
        },
        newFiles: files,
        removedImageIds: removed,
      },
      { onSuccess: onClose }
    )
  );
  const en=useLocale()==="en"
  return (
    <Dialog open onClose={isPending ? undefined : onClose} fullWidth maxWidth="md">
      <form
        onSubmit={onSubmit}
        noValidate
        dir={sourceLanguage === 'ar' ? 'rtl' : 'ltr'}
        className="flex flex-col min-h-0 text-start"
      >
       <DialogTitle>{product ? t("editProduct") : t("addNewProduct")}</DialogTitle>
        <DialogContent dividers>
          <ImagesField
              images={(product?.images ?? []).filter((i) => !removed.includes(i.id))}
              files={files}
              onAdd={(added) => setFiles((old) => [...old, ...added])}
              onRemoveFile={(index) => setFiles((old) => old.filter((_, i) => i !== index))}
              onRemove={(id) => setRemoved((old) => [...old, id])}
            />
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase mb-2 block">{t('sourceLanguage')}</label>
              <select aria-label={t('sourceLanguage')} className={inputClass} {...register('sourceLanguage')}>
                <option value="ar">{t('arabic')}</option>
                <option value="en">{t('english')}</option>
              </select>
            </div>
            <Field
              label={t('arabicProductName')}
              placeholder={t('arabicProductName')}
              error={errors.nameAr?.message}
              {...register('nameAr')}
            />
            <Field
              label={t('englishProductName')}
              placeholder={t('englishProductName')}
              error={errors.nameEn?.message}
              {...register('nameEn')}
            />
            <div>
              <label className="text-sm font-semibold text-gray-600 block mb-1 text-start">{t('arabicProductDescription')}</label>
              <textarea
                aria-label={t('arabicProductDescription')}
                placeholder={t('arabicProductDescription')}
                className={`${inputClass} h-24`}
                {...register('descriptionAr')}
              />
            </div>
            <div>
              <label className="text-sm font-semibold text-gray-600 block mb-1 text-start">{t('englishProductDescription')}</label>
              <textarea
                aria-label={t('englishProductDescription')}
                placeholder={t('englishProductDescription')}
                className={`${inputClass} h-24`}
                {...register('descriptionEn')}
              />
            </div>

            <div>
              <label className="text-[10px] font-bold text-gray-400 uppercase mb-2" >{t("primaryCategory")}</label>
              <select aria-label={t("primaryCategory2")} className={inputClass} {...register('primaryCategoryId')}>
                <option value="">{t("selectPrimaryCategory")}</option>
                {allCategories.map((c) => <option key={c.id} value={c.id}>
                   {en?c.nameEn : c.nameAr}
                  </option>)}
              </select>
              {errors.primaryCategoryId && <p className="text-xs text-red-500">{translateMessage(errors.primaryCategoryId.message ?? '', "AdminProducts", t)}</p>}
            </div>

            <CheckboxGroup control={control} name="categoryIds" label={t("extraCategories")} options={allCategories} />
            <CheckboxGroup control={control} name="ageRangeIds" label={t("ageRanges")} options={ageRanges ?? []} />

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <Field label={t("priceInEgp")} type="number" step="0.01" error={errors.basePrice?.message} {...register('basePrice', { valueAsNumber: true })} />
              <Field label={t("weightInGrams")} type="number" error={errors.weightInGrams?.message} {...register('weightInGrams', { valueAsNumber: true })} />
            </div>

            <label className="flex gap-2 text-sm"><input type="checkbox" {...register('isDepositRequired')} /> {t("depositRequired")}</label>
            {needsDeposit && (
              <Field label={t("depositPrice")} type="number" step="0.01" error={errors.depositPrice?.message}
                {...register('depositPrice', { setValueAs: (x) => (x === '' || x === null ? null : Number(x)) })} />
            )}
            <label className="flex gap-2 text-sm"><input type="checkbox" {...register('requiresCustomDelivery')} /> {t("requiresCustomDelivery")}</label>

            <VariantFields control={control} register={register} errors={errors} />
            {errors.variants?.message && <p className="text-xs text-red-500">{translateMessage(errors.variants.message ?? '', "AdminProducts", t)}</p>}
            {errors.root && <p className="text-sm text-red-500">{translateMessage(errors.root.message ?? '', "AdminProducts", t)}</p>}
          </div>
          {product && <label className="flex gap-2 text-sm"><input type="checkbox" {...register('isActive')} /> {t("published")}</label>}
        </DialogContent>
        <DialogActions>
          <button type="button" onClick={onClose} disabled={isPending} className="px-6 py-3 font-bold text-gray-400">{t("cancel")}</button>
          <button disabled={isPending} className="px-6 py-3 rounded-2xl font-bold text-white bg-gray-900 disabled:opacity-60">
            {isPending ? t("saving") : t("saveProduct")}
          </button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
