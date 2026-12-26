
import { useTranslations } from 'next-intl';
import type { AgeRange } from '../age-ranges.types';
import AgeRangesTable from './AgeRangesTable';

interface AgeRangesContentProps {
  ranges: AgeRange[];
  isLoading: boolean;
  isError: boolean;
  search: string;
  onRetry: () => void;
  onEdit: (range: AgeRange) => void;
  onDelete: (range: AgeRange) => void;
}

export default function AgeRangesContent({
  ranges,
  isLoading,
  isError,
  search,
  onRetry,
  onEdit,
  onDelete,
}: AgeRangesContentProps) {
  const t = useTranslations("AdminAgeRanges");
  return (
    <section className="overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-xl">
      {isLoading ? (
        <div className="p-12 text-center text-sm font-medium text-gray-400">
          {t("loadingAgeRanges")}
        </div>
      ) : isError ? (
        <div className="p-12 text-center">
          <p className="font-semibold text-red-500">
            {t("loadError")}
          </p>

          <button
            onClick={onRetry}
            className="mt-2 text-sm font-bold text-loly-sky hover:underline"
          >
            {t("tryAgain")}</button>
        </div>
      ) : ranges.length === 0 ? (
        <div className="p-12 text-center">
          <p className="font-semibold text-gray-700">
            {search ? t("noMatchingAgeRanges") : t("noAgeRangesYet")}
          </p>

          <p className="mt-1 text-sm text-gray-400">
            {search
              ? t("noSearchResults")
              : t("emptyDescription")}
          </p>
        </div>
      ) : (
        <AgeRangesTable
          ranges={ranges}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      )}
    </section>
  );
}
