import { Sort, SORT_OPTIONS } from '../utils/filters';

interface Props {
  sort: Sort;
  inStockOnly: boolean;
  onSortChange: (sort: string) => void;
  onStockChange: (inStockOnly: boolean) => void;
}

function Radio({ name, label, checked, onChange }: { name: string; label: string; checked: boolean; onChange: () => void }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer text-sm text-gray-600">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="w-4 h-4 " />
      {label}
    </label>
  );
}

export default function SortFilter({ sort, inStockOnly, onSortChange, onStockChange }: Props) {
  return (
    <>
      <fieldset className="pt-6 border-t border-gray-100 space-y-3">
        <legend className="text-lg font-bold text-gray-800 mb-4 font-serif">Sort By</legend>
        {SORT_OPTIONS.map((o) => (
          <Radio key={o.value} name="sort" label={o.label} checked={sort === o.value} onChange={() => onSortChange(o.value)} />
        ))}
      </fieldset>

      <fieldset className="pt-6 border-t border-gray-100 space-y-3">
        <legend className="text-lg font-bold text-gray-800 mb-4 font-serif">Availability</legend>
        <Radio name="stock" label="All products" checked={!inStockOnly} onChange={() => onStockChange(false)} />
        <Radio name="stock" label="In stock only" checked={inStockOnly} onChange={() => onStockChange(true)} />
      </fieldset>
    </>
  );
}