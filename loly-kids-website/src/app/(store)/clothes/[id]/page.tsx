import { cache } from 'react';
import { notFound } from 'next/navigation';
import { getProductApi } from '../../../../../features/productDetails/api/getProduct';
import serverApi from '../../../../../axios/apiServer';
import { toError } from '../../../../../lib/errors';
import ProductGallery from '../../../../../features/productDetails/components/ProductGallery';
import ProductInfo from '../../../../../features/productDetails/components/ProductInfo';
import ProductPurchase from '../../../../../features/productDetails/components/ProductPurchase';
import ProductVideos from '../../../../../features/productDetails/components/ProductVideos';


// cache: one request for both metadata and page
const getProduct = cache(async (id: string) => {
  try {
    return await getProductApi(id, serverApi);
  } catch (error) {
    if (toError(error).status === 404) notFound();
    throw error;
  }
});

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props) {
  const product = await getProduct((await params).id);
  return { title: product.name, description: product.description || undefined };
}

export default async function Page({ params }: Props) {
  const product = await getProduct((await params).id);

  return (
    <main className="md:w-[90%] mx-auto w-full px-4 md:px-6 py-10 md:py-20 text-left" dir="ltr">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
        <ProductGallery key={product.id} images={product.images} name={product.name} />
        <div className="space-y-8">
          <ProductInfo product={product} />
          <ProductPurchase key={product.id} product={product} />
        </div>
      </div>
      <ProductVideos videos={product.videos} />
    </main>
  );
}