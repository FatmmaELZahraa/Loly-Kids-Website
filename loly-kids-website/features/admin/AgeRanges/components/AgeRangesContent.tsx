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
  return (
    <section className="overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-xl">
      {isLoading ? (
        <div className="p-12 text-center text-sm font-medium text-gray-400">
          Loading age ranges…
        </div>
      ) : isError ? (
        <div className="p-12 text-center">
          <p className="font-semibold text-red-500">
            Unable to load age ranges.
          </p>

          <button
            onClick={onRetry}
            className="mt-2 text-sm font-bold text-loly-sky hover:underline"
          >
            Try again
          </button>
        </div>
      ) : ranges.length === 0 ? (
        <div className="p-12 text-center">
          <p className="font-semibold text-gray-700">
            {search ? 'No matching age ranges' : 'No age ranges yet'}
          </p>

          <p className="mt-1 text-sm text-gray-400">
            {search
              ? 'Try another search.'
              : 'Add an age range to get started.'}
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