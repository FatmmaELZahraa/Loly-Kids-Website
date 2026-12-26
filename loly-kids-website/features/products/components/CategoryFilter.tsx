
// features/products/components/CategoryFilter.tsx
'use client';
import { useTranslations } from 'next-intl';
import { FaFilter } from 'react-icons/fa';
import { Category } from '../../categories/categories.types';


const flatten = (list: Category[], depth = 0): (Category & { depth: number })[] =>
  list.flatMap((c) => [{ ...c, depth }, ...flatten(c.children, depth + 1)]);

export default function CategoryFilter({ value, onChange ,data}: { value?: string; onChange: (id?: string) => void ,data:Category[]}) {
  const t = useTranslations("Products");
  const options = [{ id: undefined, name: t("all"), depth: 0 }, ...flatten(data)];

  return (
    <div>
      <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2 font-serif">
        <FaFilter className="text-loly-rose text-sm" /> {t("category")}</h3>
      <ul className="space-y-3">
        {options.map((c) => (
          <li key={c.id ?? 'all'} style={{ paddingLeft: c.depth * 12 }}>
            <button
              type="button"
              onClick={() => onChange(c.id)}
              className={`w-full text-start px-4 py-2 rounded-xl ${value === c.id ? 'bg-loly-blue text-white font-bold' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'}`}
            >
              {c.name}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}
