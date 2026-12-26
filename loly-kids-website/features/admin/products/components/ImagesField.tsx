
import { useTranslations } from 'next-intl';
// components/ImagesField.tsx
import Image from 'next/image';
import { ProductImage } from '../../../productDetails/product.types';
import { mediaUrl } from '../../../productDetails/utils/media-url';


export default function ImagesField({ images, files, onRemove, onRemoveFile, onAdd }: {
  images: ProductImage[];
  files: File[];
  onRemove: (id: string) => void;
  onRemoveFile: (index: number) => void;
  onAdd: (files: File[]) => void;
}) {
  const t = useTranslations("AdminProducts");
  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-3">
        {images.map((img) => (
          <div key={img.id} className="relative w-24 h-24">
            <Image src={mediaUrl(img.cardThumbnailUrl)} alt="" fill sizes="96px" className="object-cover rounded-2xl" />
            <button type="button" aria-label={t("removeImage")} onClick={() => onRemove(img.id)} className="absolute top-1 end-1 bg-white rounded-full px-2">✕</button>
          </div>
        ))}
      </div>
      {files.map((file, i) => (
        <p key={`${file.name}-${i}`} className="text-sm">
          {file.name} <button type="button" onClick={() => onRemoveFile(i)} className="text-red-500">{t("remove")}</button>
        </p>
      ))}
      <label className="block border-2 border-dashed border-gray-200 rounded-[2rem] p-6 bg-gray-50 text-center text-xs font-bold text-gray-400 cursor-pointer">
        {t("uploadProductImages")}<input type="file" accept="image/*" multiple className="sr-only"
          onChange={(e) => { onAdd(Array.from(e.target.files ?? [])); e.target.value = ''; }} />
      </label>
    </div>
  );
}