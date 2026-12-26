// components/CheckboxGroup.tsx
'use client';
import { useController, type Control } from 'react-hook-form';
import type { ProductValues } from '../schemas/schema';
import { useLocale } from 'next-intl';

export default function CheckboxGroup({ control, name, label, options }: {
  control: Control<ProductValues>;
  name: 'categoryIds' | 'ageRangeIds';
  label: string;
  options: { id: string; name: string,nameEn?:string | null,nameAr?:string | null }[];
}) {
  const { field } = useController({ control, name });
   const en=useLocale()==="en"

  return (
    <fieldset>
      <legend className="text-[10px] font-bold text-gray-400 uppercase mb-2">{label}</legend>
      <div className="flex flex-wrap gap-3">
        {options.map((o) => (
          <label key={o.id} className="flex items-center gap-2 text-sm">
            <input
              type="checkbox"
              checked={field.value.includes(o.id)}
              onChange={(e) =>
                field.onChange(e.target.checked ? [...field.value, o.id] : field.value.filter((id) => id !== o.id))
              }
            />
             {en?o.nameEn ?? o.name : o.nameAr ?? o.name}
          </label>
        ))}
      </div>
    </fieldset>
  );
}