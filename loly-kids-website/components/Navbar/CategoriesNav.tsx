import { Link } from '../../i18n/navigation';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface CategoriesNavProps {
  categories: Category[];
}

export default function CategoriesNav({
  categories,
}: CategoriesNavProps) {
  return (
    <div className="bg-white border-t border-gray-50 hidden md:block">
      <div className="max-w-7xl mx-auto overflow-x-auto no-scrollbar">
        <ul className="flex justify-center gap-8 py-3 text-gray-500 font-medium text-[13px] whitespace-nowrap px-4">
          {categories.map((category) => (
            <li
              key={category.id}
              className="hover:text-loly-rose cursor-pointer transition-colors font-serif text-[17px] capitalize"
            >
              <Link href={`/products/?categoryId=${category.id}`}>
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}