import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'signup', '/signup', { noIndex: true });
}

export default function SignupLayout({ children }: { children: React.ReactNode }) {
  return children;
}
