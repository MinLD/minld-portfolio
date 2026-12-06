import { Document } from '@/ui/document'
import { locales, localizedPath } from '@/lib/locale-routing'
import './globals.css'

export const metadata = { title: '404 | MinLD', robots: { index: false } }

export default function GlobalNotFound() {
  return <Document>
    <main className="container-page grid min-h-screen content-center justify-items-center gap-5 py-12 text-center">
      <p className="section-label">404</p>
      <h1 className="font-serif text-4xl font-semibold sm:text-5xl">Không tìm thấy trang</h1>
      <p className="text-[var(--soft)]" lang="en">Page not found</p>
      <div className="flex flex-wrap justify-center gap-3">
        {locales.map(locale => <a key={locale} href={localizedPath(locale)} lang={locale}
          className={locale === 'vi' ? 'button-primary' : 'button'}>{locale === 'vi' ? 'Trang chủ' : 'Home'}</a>)}
      </div>
    </main>
  </Document>
}
