// components/VariantFields.tsx
'use client';
import { useFieldArray, type Control, type FieldErrors, type UseFormRegister } from 'react-hook-form';
import { FaPlus, FaTrash } from 'react-icons/fa';
import type { ProductValues } from '../schemas/schema';
import Field from './Field';

export const emptyVariant = {variantId:null, sku: '', size: '', color: '', stockQuantity: 0, priceDelta: 0 };

export default function VariantFields({ control, register, errors }: {
  control: Control<ProductValues>;
  register: UseFormRegister<ProductValues>;
  errors: FieldErrors<ProductValues>;
}) {
  const { fields, append, remove } = useFieldArray({ control, name: 'variants' });
  const num = { valueAsNumber: true };

  return (
    <div className="space-y-3">
      <div className="flex justify-between items-center">
        <h3 className="font-bold text-gray-800 font-serif">Variants</h3>
        <button type="button" onClick={() => append(emptyVariant)} className="flex items-center gap-2 text-sm font-bold text-loly-sky">
          <FaPlus /> Add Variant
        </button>
      </div>

      {fields.map((field, i) => (
        <div key={field.id} className="rounded-3xl border border-gray-100 p-4 grid grid-cols-2 md:grid-cols-3 gap-3">
          <Field label="SKU" error={errors.variants?.[i]?.sku?.message} {...register(`variants.${i}.sku`)} />
          <Field label="Size" error={errors.variants?.[i]?.size?.message} {...register(`variants.${i}.size`)} />
          <Field label="Color" error={errors.variants?.[i]?.color?.message} {...register(`variants.${i}.color`)} />
          <Field label="Stock" type="number" error={errors.variants?.[i]?.stockQuantity?.message} {...register(`variants.${i}.stockQuantity`, num)} />
          <Field label="Price +/-" type="number" step="0.01" error={errors.variants?.[i]?.priceDelta?.message} {...register(`variants.${i}.priceDelta`, num)} />
          {fields.length > 1 && (
            <button type="button" aria-label="Remove variant" onClick={() => remove(i)} className="self-end p-3 text-red-400">
              <FaTrash />
            </button>
          )}
        </div>
      ))}
    </div>
  );
}