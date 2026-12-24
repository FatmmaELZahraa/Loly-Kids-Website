import { ProductDetails } from "../product.types";

export default function ProductInfo({ product }: { product: ProductDetails }) {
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
        <p className="text-gray-500 leading-relaxed border-l-4 border-loly-pink/20 pl-4">{product.description}</p>
      )}
      {product.isDepositRequired && product.depositPrice !== null && (
        <p className="text-sm text-loly-rose">Deposit required: {product.depositPrice} EGP</p>
      )}
      {product.requiresCustomDelivery && <p className="text-sm text-gray-500">Requires custom delivery</p>}
    </div>
  );
}