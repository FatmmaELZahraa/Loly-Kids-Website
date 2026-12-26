import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'legacyResetPassword', '/resetpass', { noIndex: true });
}

export default function LegacyResetPasswordLayout({ children }: { children: React.ReactNode }) {
  return children;
}
