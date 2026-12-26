
import { useTranslations } from 'next-intl';
import type { AgeRange } from '../age-ranges.types';
import AgeRangeTableRow from './AgeRangeTableRow';

interface AgeRangesTableProps {
  ranges: AgeRange[];
  onEdit: (range: AgeRange) => void;
  onDelete: (range: AgeRange) => void;
}

export default function AgeRangesTable({
  ranges,
  onEdit,
  onDelete,
}: AgeRangesTableProps) {
  const t = useTranslations("AdminAgeRanges");
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[720px] border-collapse text-start">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-6 py-6 font-serif font-bold">{t("name")}</th>
            <th className="px-6 py-6 font-serif font-bold">{t("minimum")}</th>
            <th className="px-6 py-6 font-serif font-bold">{t("maximum")}</th>
            <th className="px-6 py-6 font-serif font-bold">{t("status")}</th>
            <th className="px-6 py-6 font-serif font-bold">{t("created")}</th>
            <th className="px-6 py-6 text-center font-serif font-bold">
              {t("actions")}</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {ranges.map((range) => (
            <AgeRangeTableRow
              key={range.id}
              range={range}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}