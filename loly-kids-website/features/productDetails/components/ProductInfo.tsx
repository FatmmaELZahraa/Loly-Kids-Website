
import { getTranslations } from 'next-intl/server';
import { ProductDetails } from "../product.types";

export default async function ProductInfo({ product }: { product: ProductDetails }) {
  const t = await getTranslations("ProductDetails");
  const tags = [...product.categories, ...product.ageRanges];

  return (
    <div className="space-y-4">
      <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-serif italic">{product.name}</h1>
      <div className="flex flex-wrap gap-2">
        {tags.map((tag) => (
          <span key={tag.id} className="px-3 py-1 rounded-full bg-gray-50 text-xs text-gray-500">{tag.name}</span>
        ))}
      </div>
      {product.description && (
        <p className="text-gray-500 leading-relaxed border-l-4 border-loly-pink/20 ps-4">{product.description}</p>
      )}
      {product.isDepositRequired && product.depositPrice !== null && (
        <p className="text-sm text-loly-rose">{t("depositRequired")}{product.depositPrice} {t("egp")}</p>
      )}
      {product.requiresCustomDelivery && <p className="text-sm text-gray-500">{t("requiresCustomDelivery")}</p>}
    </div>
  );
}
