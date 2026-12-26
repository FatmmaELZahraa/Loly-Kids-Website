import ForgotPassword from '../../../../../features/Auth/components/ForgetPassword';
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'forgotPassword', '/forgetpass', { noIndex: true });
}

export default function ForgotPasswordPage() {
  return (
  <ForgotPassword/>
  );
}
