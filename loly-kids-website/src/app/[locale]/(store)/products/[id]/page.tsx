import { cache } from 'react';
import { notFound } from 'next/navigation';
import { getProductApi } from '../../../../../../features/productDetails/api/getProduct';
import serverApi from '../../../../../../axios/apiServer';
import { toError } from '../../../../../../lib/errors';
import ProductGallery from '../../../../../../features/productDetails/components/ProductGallery';
import ProductInfo from '../../../../../../features/productDetails/components/ProductInfo';
import ProductPurchase from '../../../../../../features/productDetails/components/ProductPurchase';
import ProductVideos from '../../../../../../features/productDetails/components/ProductVideos';
import { createPageMetadata, siteUrl, type Locale } from '@/lib/seo';
import { mediaUrl } from '../../../../../../features/productDetails/utils/media-url';


// cache: one request for both metadata and page
const getProduct = cache(async (id: string, locale: Locale) => {
  try {
    return await getProductApi(id, serverApi, locale);
  } catch (error) {
    if (toError(error).status === 404) notFound();
    throw error;
  }
});

type Props = { params: Promise<{ id: string; locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { id, locale: routeLocale } = await params;
  const locale = routeLocale as Locale;
  const product = await getProduct(id, locale);
  const name = locale === 'ar' ? product.nameAr?.trim() || product.name : product.nameEn?.trim() || product.name;
  const description = locale === 'ar'
    ? product.descriptionAr?.trim() || product.description || undefined
    : product.descriptionEn?.trim() || product.description || undefined;
  const image = [...product.images].sort((a, b) => a.sortOrder - b.sortOrder)[0];

  return createPageMetadata(locale, 'product', `/products/${encodeURIComponent(id)}`, {
    title: name,
    description,
    image: image?.detailUrl?.trim() ? {
      url: mediaUrl(image.detailUrl),
      width: image.width,
      height: image.height,
      alt: name,
    } : undefined,
  });
}

export default async function Page({ params }: Props) {
  const { id, locale: routeLocale } = await params;
  const locale = routeLocale as Locale;
  const product = await getProduct(id, locale);
  const name = locale === 'ar' ? product.nameAr?.trim() || product.name : product.nameEn?.trim() || product.name;

  return (
    <main className="md:w-[90%] mx-auto w-full px-4 md:px-6 py-10 md:py-20 text-start" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <ProductGallery key={product.id} images={product.images} name={name} />
        <div className="space-y-8">
          <ProductInfo product={product} />
          <ProductPurchase key={product.id} product={product} />
        </div>
      </div>
      <ProductVideos videos={product.videos} />
    </main>
  );
}
