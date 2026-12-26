import { HomePage } from "../../../../components/HomePage";
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'home', '/');
}


export default function Home() {

  return (
    <HomePage/>
  );
}
