'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import useEmblaCarousel from 'embla-carousel-react';
import type { ProductsResponse } from '../../features/products/products.types';
import ProductCard from '../../features/products/components/ProductCard';
import { Link } from '../../i18n/navigation';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';

export function NewArrivalsSection({ products, error }: { products: ProductsResponse | null; error: boolean }) {
  const t = useTranslations('HomePage');
  const paginationT = useTranslations('Products');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: isRtl ? 'rtl' : 'ltr',
    align: 'start',
    slidesToScroll: 1,
    containScroll: 'trimSnaps',
  });
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateNavigation = useCallback(() => {
    if (!emblaApi) {
      setCanScrollPrevious(false);
      setCanScrollNext(false);
      return;
    }

    setCanScrollPrevious(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const frameId = window.requestAnimationFrame(updateNavigation);
    emblaApi.on('select', updateNavigation);
    emblaApi.on('reInit', updateNavigation);

    return () => {
      window.cancelAnimationFrame(frameId);
      emblaApi.off('select', updateNavigation);
      emblaApi.off('reInit', updateNavigation);
    };
  }, [emblaApi, updateNavigation]);

  return (
    <section className="py-16 md:py-20 px-4 md:px-6 max-w-7xl mx-auto text-start">
      <div className="mb-8 flex flex-row items-end justify-between gap-4 md:mb-12">
        <div>
          <p className="mb-1 text-[10px] font-bold uppercase tracking-widest text-loly-sky md:mb-2 md:text-xs">
            {t('freshCollection')}
          </p>
          <h2 className="font-serif text-2xl italic text-loly-pink md:text-4xl">
            {t('newArrivals')}
          </h2>
        </div>

        {!error && products?.items.length ? (
          <div className="flex shrink-0 gap-2">
            <button
              type="button"
              aria-label={paginationT('previous')}
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrevious}
              className="rounded-full border p-2.5 transition-all hover:bg-loly-pink hover:text-white disabled:cursor-not-allowed disabled:opacity-40 md:p-3"
            >
              <FaChevronLeft className={isRtl ? 'rotate-180' : ''} size={14} />
            </button>
            <button
              type="button"
              aria-label={paginationT('next')}
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              className="rounded-full border p-2.5 transition-all hover:bg-loly-pink hover:text-white disabled:cursor-not-allowed disabled:opacity-40 md:p-3"
            >
              <FaChevronRight className={isRtl ? 'rotate-180' : ''} size={14} />
            </button>
          </div>
        ) : null}
      </div>

      {error ? (
        <p role="alert" className="py-10 text-center text-gray-500">
          {t('productsLoadError')}
        </p>
      ) : products?.items.length ? (
        <div ref={emblaRef} dir={isRtl ? 'rtl' : 'ltr'} className="overflow-hidden">
          <div className="-ms-4 flex touch-pan-y md:-ms-6">
            {products.items.map((product) => (
              <div
                key={product.id}
                className="min-w-0 shrink-0 basis-full ps-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 md:ps-6"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <p className="py-10 text-center text-gray-500">
          {t('noProducts')}
        </p>
      )}
    </section>
  );
}

export function GamesSection({ products, error }: { products: ProductsResponse | null; error: boolean }) {
  const t = useTranslations('HomePage');
  return (
    <section className="py-16 md:py-20 px-4 md:px-6 max-w-7xl mx-auto text-start">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end mb-8 md:mb-12 gap-4">
        <div><p className="text-loly-sky font-bold uppercase tracking-widest text-[10px] md:text-xs mb-1 md:mb-2">{t('toysCollection')}</p><h2 className="text-2xl md:text-4xl font-bold text-loly-pink font-serif">{t('games')}</h2></div>
        <Link href="/products" className="flex items-center gap-2 px-5 py-2.5 border-2 border-loly-sky text-loly-rose rounded-full text-xs md:text-sm font-bold hover:bg-loly-pink hover:text-white transition-all duration-300 shadow-sm active:scale-95 group">{t('discoverAll')}<FaArrowRight size={12} className="group-hover:translate-x-1 transition-transform" /></Link>
      </div>
      {error ? <p role="alert" className="py-10 text-center text-gray-500">{t('productsLoadError')}</p> : products?.items.length ? <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">{products.items.map((product) => <ProductCard key={product.id} product={product} />)}</div> : <p className="py-10 text-center text-gray-500">{t('noProducts')}</p>}
    </section>
  );
}
