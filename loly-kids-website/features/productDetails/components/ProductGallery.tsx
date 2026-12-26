'use client';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import Image from 'next/image';
import { ProductImage } from '../product.types';
import { mediaUrl } from '../utils/media-url';


export default function ProductGallery({ images, name }: { images: ProductImage[]; name: string }) {
  const t = useTranslations('ProductDetails');
  const sorted = [...images].sort((a, b) => a.sortOrder - b.sortOrder);
  const [index, setIndex] = useState(0);
  const current = sorted[index];

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-gray-50 border border-gray-100">
        {current && (
          <Image src={mediaUrl(current.detailUrl)} alt={name} fill priority
            sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
        )}
      </div>

      {sorted.length > 1 && (
        <div className="flex gap-3 overflow-x-auto">
          {sorted.map((image, i) => (
            <button key={image.id} type="button" onClick={() => setIndex(i)} aria-label={t("image", { number: i + 1 })}
              className={`relative w-20 h-20 shrink-0 rounded-2xl overflow-hidden border-2 ${i === index ? 'border-loly-pink' : 'border-transparent'}`}>
              <Image src={mediaUrl(image.cardThumbnailUrl)} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
