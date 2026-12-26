import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'adminEmails', '/admin/emails', { noIndex: true });
}

export default function AdminEmailsLayout({ children }: { children: React.ReactNode }) {
  return children;
}
