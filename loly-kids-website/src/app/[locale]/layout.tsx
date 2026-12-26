import { Readex_Pro } from "next/font/google";
import "./globals.css";

import QClientProviders from "../../../providers/queryProvider";
import {
  getMessages,
  setRequestLocale,
} from "next-intl/server";

import { NextIntlClientProvider } from "next-intl";
import { routing } from "../../../i18n/routing";
import type { Metadata } from 'next';
import { createPageMetadata, siteUrl, type Locale } from '../../lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  const homeMetadata = await createPageMetadata(locale as Locale, 'home', '/');
  return {
    metadataBase: siteUrl,
    title: {
      default: typeof homeMetadata.title === 'string' ? homeMetadata.title : 'Loly Kids',
      template: locale === 'ar' ? ' لولي كيدز | %s ' : 'Loly Kids| %s ',
    },
    description: homeMetadata.description,
    keywords: homeMetadata.keywords,
  };
}

const readex = Readex_Pro({
  subsets: ["arabic", "latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-readex",
});

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export default async function RootLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  setRequestLocale(locale);

  const messages = await getMessages();

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={`${readex.variable} font-sans`}>
        <NextIntlClientProvider
          locale={locale}
          messages={messages}
        >
          <QClientProviders>{children}</QClientProviders>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
