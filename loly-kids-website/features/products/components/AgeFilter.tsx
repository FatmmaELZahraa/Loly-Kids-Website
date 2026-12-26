
import { useTranslations } from 'next-intl';
import { PublicAgeRange } from "../../ageRangesCustomer/getAgeRanges.types";
import { translateMessage } from "../../../i18n/translate-message";


const formatAge = (months: number, t: ReturnType<typeof useTranslations>) => {
  const years = Math.round(months / 12);

  return `${years} ${translateMessage(years === 1 ? 'year' : 'years', "Products", t)}`;
};

export default function AgeFilter({
  value,
  onChange,
  data,
}: {
  value?: string;
  onChange: (id?: string) => void;
  data: PublicAgeRange[];
}) {
  const t = useTranslations("Products");
  return (
    <div className="bg-gray-50 p-4 rounded-2xl mb-8 flex items-center gap-4 overflow-x-auto no-scrollbar">
      <span className="text-xs font-serif text-gray-500 uppercase whitespace-nowrap">
        {t("filterByAge")}</span>

      {data.map((age) => (
        <button
          key={age.id}
          type="button"
          onClick={() => onChange(value === age.id ? undefined : age.id)}
          className={`px-4 py-1.5 border rounded-full text-xs font-bold whitespace-nowrap ${
            value === age.id
              ? "bg-loly-sky border-loly-sky text-white"
              : "bg-white border-gray-200 text-gray-600"
          }`}
        >
          {formatAge(age.minimumMonths, t)} - {formatAge(age.maximumMonths, t)}
        </button>
      ))}
    </div>
  );
}
