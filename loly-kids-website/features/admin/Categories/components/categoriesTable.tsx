
import { useTranslations } from 'next-intl';
import { AdminCategory } from "../categories.types";
import { CategoryRow } from "./categoryRow";

export function CategoriesTable({
  categories,
  allCategories,
  onEdit,
  onDelete,
}: {
  categories: AdminCategory[];
  allCategories: AdminCategory[];
  onEdit: (category: AdminCategory) => void;
  onDelete: (category: AdminCategory) => void;
}) {
  const t = useTranslations("AdminCategories");
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] border-collapse text-start">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-5 py-5 font-serif font-bold">{t("categoryName2")}</th>
            <th className="px-5 py-5 font-serif font-bold">{t("slug")}</th>
            <th className="px-5 py-5 font-serif font-bold">{t("parentCategory2")}</th>
            <th className="px-5 py-5 font-serif font-bold">{t("requiresSize2")}</th>
            <th className="px-5 py-5 font-serif font-bold">{t("requiresColor2")}</th>
            <th className="px-5 py-5 font-serif font-bold">{t("status")}</th>
            <th className="px-5 py-5 text-center font-serif font-bold">
              {t("actions")}</th>
          </tr>
        </thead>

        <tbody className="divide-y divide-gray-100">
          {categories.map((category) => (
            <CategoryRow
              key={category.id}
              category={category}
              allCategories={allCategories}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}