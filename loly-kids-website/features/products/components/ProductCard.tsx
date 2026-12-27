
import { useTranslations } from 'next-intl';
// features/products/components/ProductCard.tsx
import Image from 'next/image';
import { Link } from '../../../i18n/navigation';
import { FaShoppingCart } from 'react-icons/fa';
import { APIURL } from '../../../constant/api';
import type { Product } from '../products.types';
import { useAddToCart } from '../../cart/hooks/useAddToCart';

export default function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("Products");
  const { id, name, basePrice, minEffectivePrice: min, maxEffectivePrice: max } = product;
  const onSale = max < basePrice;
  const href = `/products/${id}`;
  const addToCart = useAddToCart();


  return (
    <div className="group relative bg-white rounded-[2.5rem] border border-gray-100 p-4 hover:shadow-2xl transition-all font-serif">
      {onSale && (
        <span className="absolute top-6 start-6 z-10 bg-loly-rose text-white text-[10px] font-bold px-3 py-1 rounded-full">{t("sale")}</span>
      )}
      <Link href={href} className="block relative aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-4">
        {product.primaryImageCardUrl && (
          <Image
            src={new URL(product.primaryImageCardUrl, APIURL).toString()}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
        )}
      </Link>
      <div className="px-2">
        <h3 className="font-bold text-gray-800 text-lg">{name}</h3>
        {!product.isInStock && <p className="text-xs text-red-500">{t("outOfStock")}</p>}
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
            <span className="text-loly-sky font-bold text-xl">{min < max && `${t('from')} `}{min} {t("egp")}</span>
            {onSale && <span className="text-gray-400 text-xs line-through">{basePrice} {t("egp")}</span>}
          </div>
          {/* <button
            type="button"
            aria-label={t('Add to cart')}
            disabled={!product.isInStock}
            className="bg-gray-900 text-white p-4 rounded-2xl hover:bg-loly-rose disabled:opacity-40"
          >
            <FaShoppingCart />
          </button> */}
        </div>
        <Link href={href} className="mt-6 block text-center py-2.5 text-xs font-bold text-gray-400 border border-gray-100 rounded-xl uppercase tracking-widest hover:bg-gray-50">
          {t("showDetails")}</Link>
      </div>
    </div>
  );
}
