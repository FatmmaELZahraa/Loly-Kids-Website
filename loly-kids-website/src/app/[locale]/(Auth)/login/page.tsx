import LoginForm from "../../../../../features/Auth/components/LoginForm";
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'login', '/login', { noIndex: true });
}
export default function LoginPage() {
  return (
    <div className="min-h-screen">
      <LoginForm  />
       
    </div>
  );
}
