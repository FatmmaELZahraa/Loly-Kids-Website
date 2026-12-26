
import { useTranslations } from 'next-intl';
import ProductCard from './ProductCard';
import type { Product } from '../products.types';

export default function ProductGrid({ products }: { products: Product[] }) {
  const t = useTranslations("Products");
  if (!products.length) return <p className="text-center text-gray-500 py-10">{t("emptyResults")}</p>;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-start">
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}