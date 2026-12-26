import type { Metadata } from 'next';
import { getMessages } from 'next-intl/server';

export type Locale = 'ar' | 'en';
export type SeoPage =
  | 'home' | 'about' | 'contact' | 'products' | 'product' | 'cart' | 'checkout'
  | 'confirmation' | 'login' | 'signup' | 'forgotPassword' | 'resetPassword'
  | 'verifyEmail' | 'resendVerification' | 'signupSuccess' | 'profile'
  | 'legacyResetPassword' | 'userReview' | 'productDemo' | 'adminAgeRanges'
  | 'adminCategories' | 'adminEmails' | 'adminOffers' | 'adminOrders'
  | 'adminProducts' | 'adminReviews' | 'supportOrders' | 'supportProducts';

export const siteUrl = new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://lolykids-shop.com');

type SeoEntry = { title: string; description: string; keywords: string };
type SeoOptions = {
  noIndex?: boolean;
  title?: string; 
  description?: string;
  image?: { url: string; width?: number; height?: number; alt?: string };
};

function localizedUrl(locale: Locale, path: string) {
  const suffix = path === '/' ? '' : `/${path.replace(/^\/+/, '')}`;
  return new URL(`/${locale}${suffix}`, siteUrl);
}

export async function createPageMetadata(
  locale: Locale,
  page: SeoPage,
  path: string,
  options: SeoOptions = {}
): Promise<Metadata> {
  const messages = await getMessages({ locale });
  const seo = (messages as unknown as { SEO: Record<SeoPage, SeoEntry> }).SEO[page];
  const title = options.title ?? seo.title;
  const description = options.description ?? seo.description;
  const canonical = localizedUrl(locale, path);
  const image = options.image ?? {
    url: new URL('/logo.jpg', siteUrl).toString(),
    alt: locale === 'ar' ? 'شعار لولي كيدز' : 'Loly Kids logo',
  };
  const publicPage = !options.noIndex;

  return {
    title,
    description,
    keywords: seo.keywords.split(',').map((keyword) => keyword.trim()),
    alternates: {
      canonical: canonical.toString(),
      languages: {
        ar: localizedUrl('ar', path).toString(),
        en: localizedUrl('en', path).toString(),
        'x-default': localizedUrl('ar', path).toString(),
      },
    },
    robots: { index: publicPage, follow: publicPage },
    ...(publicPage && {
      openGraph: {
        type: 'website' as const,
        siteName: locale === 'ar' ? 'لولي كيدز' : 'Loly Kids',
        locale: locale === 'ar' ? 'ar_EG' : 'en_US',
        url: canonical.toString(),
        title,
        description,
        images: [image],
      },
      twitter: {
        card: 'summary_large_image' as const,
        title,
        description,
        images: [image],
      },
    }),
  };
}
