'use client';
import { useState } from 'react';
import { FaShoppingCart, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import OptionPicker from './OptionPicker';
import { ProductDetails } from '../product.types';
import { useAddToCart } from '../../cart/hooks/useAddToCart';

const unique = (values: (string | null)[]) => [...new Set(values.filter((v): v is string => !!v))];

export default function ProductPurchase({ product }: { product: ProductDetails }) {
  const addToCart = useAddToCart();

  const [size, setSize] = useState('');
  const [color, setColor] = useState('');

  const sizes = unique(product.variants.map((v) => v.size));
  const activeSize = sizes.length === 1 ? sizes[0] : size;

  const sizeVariants = product.variants.filter((v) => !sizes.length || v.size === activeSize);
  const colors = unique(sizeVariants.map((v) => v.color));
  const activeColor = colors.length === 1 ? colors[0] : color;

  const variant = sizeVariants.find((v) => !colors.length || v.color === activeColor);
  const price = variant?.effectivePrice ?? product.basePrice;

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="text-3xl font-bold text-loly-sky">{price} EGP</span>
        {price < product.basePrice && (
          <span className="text-xl text-gray-300 line-through">{product.basePrice} EGP</span>
        )}
      </div>

      <OptionPicker label="Select Size" options={sizes} value={activeSize}
        onChange={(value) => { setSize(value); setColor(''); }} />
      <OptionPicker label="Select Color" options={colors} value={activeColor} onChange={setColor} />

      {variant && (
        <p className={`flex items-center gap-2 font-bold text-xs uppercase ${variant.isInStock ? 'text-green-500' : 'text-red-500'}`}>
          {variant.isInStock
            ? <><FaCheckCircle /> In Stock ({variant.stockQuantity} units left)</>
            : <><FaExclamationTriangle /> Out of Stock</>}
        </p>
      )}

      {/* connect to the cart module later */}
      <button type="button"  disabled={!variant?.isInStock || addToCart.isPending}
  onClick={() => variant && addToCart.mutate({
    itemType: 1, productId: product.id, variantId: variant.id, packageOfferId: null, quantity: 1,
  })}
        className="w-full flex items-center justify-center gap-3 py-5 rounded-[2rem] font-bold text-lg bg-gray-900 text-white hover:bg-loly-sky disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed">
        Add to Cart <FaShoppingCart />
      </button>
    </div>
  );
}