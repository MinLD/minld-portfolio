import { notFound } from 'next/navigation'
import { locales } from '@/lib/locale-routing'
import { PreferencesProvider } from '@/lib/preferences'
import { Document, siteMetadata, siteViewport } from '@/ui/document'
import '../globals.css'

const descriptions = {
  vi: 'Portfolio của Luân Đỗ (MinLD): các dự án full stack, kiểm thử tự động và hành trình phát triển phần mềm.',
  en: 'Luân Đỗ (MinLD) portfolio with full stack projects, automated testing and software engineering experience.',
}

export const dynamicParams = false
export const viewport = siteViewport

export function generateStaticParams() {
  return locales.map(locale => ({ locale }))
}

export async function generateMetadata({ params }) {
  const { locale } = await params
  const description = descriptions[locale]
  return {
    ...siteMetadata,
    title: locale === 'vi' ? { ...siteMetadata.title, default: 'MinLD · Hồ sơ kỹ sư phần mềm' } : siteMetadata.title,
    description,
    openGraph: { type: 'website', siteName: 'MinLD Portfolio', description, images: ['/og-image.svg'] },
    twitter: { card: 'summary_large_image', description, images: ['/og-image.svg'] },
  }
}

export default async function LocaleLayout({ children, params }) {
  const { locale } = await params
  if (!locales.includes(locale)) notFound()

  return <Document locale={locale} intro>
    <PreferencesProvider initialLocale={locale}>{children}</PreferencesProvider>
  </Document>
}
