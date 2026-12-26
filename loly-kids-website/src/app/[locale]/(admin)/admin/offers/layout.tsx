import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'adminOffers', '/admin/offers', { noIndex: true });
}

export default function AdminOffersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
