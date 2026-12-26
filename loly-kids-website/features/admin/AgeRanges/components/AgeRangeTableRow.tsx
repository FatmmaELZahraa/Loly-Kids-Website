
import { useTranslations } from 'next-intl';
import { Pencil, Trash2 } from 'lucide-react';
import type { AgeRange } from '../age-ranges.types';

interface AgeRangeTableRowProps {
  range: AgeRange;
  onEdit: (range: AgeRange) => void;
  onDelete: (range: AgeRange) => void;
}

function formatDate(value: string) {
  const date = new Date(value);

  return Number.isNaN(date.getTime())
    ? '—'
    : date.toLocaleDateString();
}

export default function AgeRangeTableRow({
  range,
  onEdit,
  onDelete,
}: AgeRangeTableRowProps) {
  const t = useTranslations("AdminAgeRanges");
  return (
    <tr className="transition-colors hover:bg-loly-pink/5">
      <td className="px-6 py-5 font-bold text-gray-800">
        {range.name}
      </td>

      <td className="px-6 py-5 text-sm text-gray-600">
        {range.minimumMonths} {t("months")}
      </td>

      <td className="px-6 py-5 text-sm text-gray-600">
        {range.maximumMonths} {t("months")}
      </td>

      <td className="px-6 py-5">
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-bold ${
            range.isActive
              ? 'bg-green-100 text-green-600'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          {range.isActive ? t("active") : t("inactive")}
        </span>
      </td>

      <td className="px-6 py-5 text-xs text-gray-400">
        {formatDate(range.createdAt)}
      </td>

      <td className="px-6 py-5">
        <div className="flex justify-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(range)}
            aria-label={t("edit", { name: range.name })}
            className="rounded-xl bg-gray-50 p-2.5 text-gray-400 transition hover:bg-loly-sky/10 hover:text-loly-sky"
          >
            <Pencil size={16} />
          </button>

          <button
            type="button"
            onClick={() => onDelete(range)}
            aria-label={t("delete", { name: range.name })}
            className="rounded-xl bg-gray-50 p-2.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}
