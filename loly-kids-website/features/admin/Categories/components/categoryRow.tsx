
import { useLocale, useTranslations } from 'next-intl';
import { Pencil, Trash2 } from "lucide-react";
import { AdminCategory } from "../categories.types";

export function CategoryRow({
  category,
  allCategories,
  onEdit,
  onDelete,
}: {
  category: AdminCategory;
  allCategories: AdminCategory[];
  onEdit: (category: AdminCategory) => void;
  onDelete: (category: AdminCategory) => void;
}) {
   const en=useLocale()==="en"
  const t = useTranslations("AdminCategories");
  const parentName = category.parentCategoryId
    ? allCategories.find((item) => item.id === category.parentCategoryId)?.name ??
      'Unknown category'
    : 'No Parent';

  return (
    <tr className="transition-colors hover:bg-loly-pink/5">
      <td className="px-5 py-5 font-bold text-gray-800">
      {en?category.nameEn : category.nameAr}
      </td>
      <td className="px-5 py-5 font-mono text-sm text-gray-600">
        {category.slug}
      </td>
      <td className="px-5 py-5 text-sm text-gray-600">{parentName}</td>
      <td className="px-5 py-5 text-sm text-gray-600">
        {category.requiresSize ? t("yes") : t("no")}
      </td>
      <td className="px-5 py-5 text-sm text-gray-600">
        {category.requiresColor ? t("yes") : t("no")}
      </td>
      <td className="px-5 py-5">
        <span
          className={`rounded-full px-3 py-1 text-[10px] font-bold ${
            category.isActive
              ? 'bg-green-100 text-green-600'
              : 'bg-gray-100 text-gray-500'
          }`}
        >
          {category.isActive ? t("active") : t("inactive")}
        </span>
      </td>
      <td className="px-5 py-5">
        <div className="flex justify-center gap-2">
          <button
            type="button"
            onClick={() => onEdit(category)}
            aria-label={t("edit", { name: category.name })}
            className="rounded-xl bg-gray-50 p-2.5 text-gray-400 hover:bg-loly-sky/10 hover:text-loly-sky"
          >
            <Pencil size={16} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(category)}
            aria-label={t("delete", { name: category.name })}
            className="rounded-xl bg-gray-50 p-2.5 text-gray-400 hover:bg-red-50 hover:text-red-500"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </td>
    </tr>
  );
}
