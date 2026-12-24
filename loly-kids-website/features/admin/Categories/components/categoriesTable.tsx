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
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] border-collapse text-left">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-5 py-5 font-serif font-bold">Category Name</th>
            <th className="px-5 py-5 font-serif font-bold">Slug</th>
            <th className="px-5 py-5 font-serif font-bold">Parent Category</th>
            <th className="px-5 py-5 font-serif font-bold">Requires Size</th>
            <th className="px-5 py-5 font-serif font-bold">Requires Color</th>
            <th className="px-5 py-5 font-serif font-bold">Status</th>
            <th className="px-5 py-5 text-center font-serif font-bold">
              Actions
            </th>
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