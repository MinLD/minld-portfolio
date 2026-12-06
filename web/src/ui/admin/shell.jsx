'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUpRight, FolderKanban, Hash, LayoutDashboard, Tags, Zap } from 'lucide-react'
import { usePreferences } from '@/lib/preferences'
import { localizedPath } from '@/lib/locale-routing'
import { Logo, PreferenceControls } from '@/ui/portfolio-shell'

const navigation = [
  { key: 'dashboard', href: '/admin/', icon: LayoutDashboard },
  { key: 'projects', href: '/admin/projects/', icon: FolderKanban },
  { key: 'moments', href: '/admin/moments/', icon: Zap },
  { key: 'momentCategories', href: '/admin/moments/category/', icon: Tags },
  { key: 'momentHashtags', href: '/admin/moments/hagtag/', icon: Hash },
]

export function AdminShell({ children }) {
  const { t, locale } = usePreferences()
  const path = usePathname()

  return <div className="min-h-dvh bg-[var(--bg)]">
    <a href="#admin-content"
      className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-[var(--action-bg)] focus:p-2 focus:text-[var(--action-fg)]">
      {locale === 'vi' ? 'Đến nội dung' : 'Skip to content'}
    </a>
    <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--page)] px-3 py-2 sm:px-8 sm:py-3">
      <Logo />
      <div className="flex shrink-0 items-center gap-1 sm:gap-2">
        <Link className="icon-button shrink-0" href={localizedPath(locale)} aria-label={t('admin.viewPortfolio')} title={t('admin.viewPortfolio')}>
          <ArrowUpRight size={17} aria-hidden="true" />
        </Link>
        <PreferenceControls />
      </div>
    </header>
    <div className="mx-auto max-w-[1600px] lg:grid lg:grid-cols-[14rem_minmax(0,1fr)]">
      <aside className="border-b border-[var(--border)] px-3 pt-3 pb-2 sm:p-4 lg:min-h-[calc(100vh-4rem)] lg:border-r lg:border-b-0">
        <p className="section-label mb-2">{locale === 'vi' ? 'Quản trị demo' : 'Demo administration'}</p>
        <nav className="flex flex-wrap gap-1 lg:flex-col" aria-label={t('admin.administration')}>
          {navigation.map(({ key, href, icon: Icon }) => {
            const translatedHref = localizedPath(locale, href)
            const active = path.replace(/\/$/, '') === translatedHref.replace(/\/$/, '')
            const label = t(`admin.${key}`)
            return <Link key={key} href={translatedHref} aria-current={active ? 'page' : undefined}
              className={`flex min-h-10 items-center gap-2 rounded-lg px-2.5 py-2 text-sm transition-colors ${active ? 'bg-[var(--surface)] text-[var(--fg)]' : 'text-[var(--soft)] hover:bg-[var(--panel)]'}`}>
              <Icon size={17} className="shrink-0" aria-hidden="true" />{label}
            </Link>
          })}
        </nav>
      </aside>
      <main id="admin-content" className="min-w-0 p-3 sm:p-8">{children}</main>
    </div>
  </div>
}
