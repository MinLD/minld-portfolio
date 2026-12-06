'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { ArrowUp, Facebook, Github, Linkedin, Mail, Menu, Moon, Send, Sun, X } from 'lucide-react'
import { footerNavigation, mainNavigation } from '@/config/navigation'
import { localizedPath, stripLocale } from '@/lib/locale-routing'
import { usePreferences } from '@/lib/preferences'
import { LanguageSwitcher } from './language-switcher'

function ZaloIcon({ size }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.5a8.5 8.5 0 0 1-8.5 8.5c-1.4 0-2.6-.3-3.8-.9L4 20.5l1.2-3.9A8.5 8.5 0 1 1 20.5 11.5Z" />
    <path d="M9 8.5h6l-6 6h6" />
  </svg>
}

const socials = [
  { label: 'GitHub', href: 'https://github.com/MinLD', icon: Github },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/minld/', icon: Linkedin },
  { label: 'Facebook', href: 'https://www.facebook.com/LuanDo2208', icon: Facebook },
  { label: 'Zalo', href: 'https://zalo.me/0918607139', icon: ZaloIcon },
  { label: 'Telegram', href: 'https://t.me/+84918607139', icon: Send },
  { label: 'Email', href: 'mailto:dodangminhluan@gmail.com', icon: Mail },
]

export function SocialLinks() {
  return <div className="flex flex-wrap items-center gap-2">
    {socials.map(({ label, href, icon: Icon }) => (
      <a key={label} href={href} className="icon-button" aria-label={label}><Icon size={19} /></a>
    ))}
  </div>
}

export function Logo({ landing = false }) {
  return <SectionLink section="home" landing={landing} className="shrink-0 font-mono text-xl font-semibold tracking-tight" aria-label="MinLD">
    ~/minld<span className="text-[var(--muted)]">_</span>
  </SectionLink>
}

export function PreferenceControls() {
  const { t, resolvedTheme, setTheme } = usePreferences()
  const next = resolvedTheme === 'dark' ? 'light' : 'dark'
  const Icon = next === 'light' ? Sun : Moon
  const label = `${t('theme.label')}: ${t(`theme.${next}`)}`

  return <div className="flex shrink-0 items-center gap-1.5">
    <LanguageSwitcher />
    <button type="button" className="icon-button" aria-label={label} onClick={() => setTheme(next)}>
      <Icon size={19} aria-hidden="true" />
    </button>
  </div>
}

function SectionLink({ section, landing, children, ...props }) {
  const { locale } = usePreferences()
  return landing
    ? <a href={`#${section}`} {...props}>{children}</a>
    : <Link href={`${localizedPath(locale)}#${section}`} prefetch={false} {...props}>{children}</Link>
}

function useActiveSection(landing) {
  const [active, setActive] = useState('home')

  useEffect(() => {
    if (!landing) return
    const observer = new IntersectionObserver(entries => {
      const entering = entries.find(entry => entry.isIntersecting)
      if (entering) setActive(entering.target.id)
    }, { rootMargin: '-18% 0px -70% 0px' })
    for (const { section } of mainNavigation) {
      const element = document.getElementById(section)
      if (element) observer.observe(element)
    }
    return () => observer.disconnect()
  }, [landing])

  return active
}

function PortfolioHeader({ path, landing }) {
  const [open, setOpen] = useState(false)
  const active = useActiveSection(landing)
  const { t, locale } = usePreferences()
  const linkClass = current => `rounded-lg px-3 py-2 text-sm whitespace-nowrap ${current ? 'bg-[var(--surface)] text-[var(--fg)]' : 'text-[var(--soft)] hover:bg-[var(--surface)]'}`

  useEffect(() => {
    if (!open) return
    function closeOnEscape(event) {
      if (event.key === 'Escape' && !event.defaultPrevented) {
        setOpen(false)
        document.getElementById('mobile-nav-toggle')?.focus()
      }
    }
    document.addEventListener('keydown', closeOnEscape)
    return () => document.removeEventListener('keydown', closeOnEscape)
  }, [open])

  function itemLink({ section, labelKey }) {
    const current = landing ? active === section : section === 'projects' && path.startsWith('/projects/')
    return <SectionLink key={section} section={section} landing={landing}
      aria-current={current ? 'location' : undefined} className={linkClass(current)}
      onClick={() => setOpen(false)}>{t(labelKey)}</SectionLink>
  }

  return <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--page)]/95 backdrop-blur">
    <div className="container-page flex min-h-16 items-center justify-between gap-3">
      <Logo landing={landing} />
      <nav className="hidden items-center lg:flex" aria-label={locale === 'vi' ? 'Menu chính' : 'Main navigation'}>{mainNavigation.map(itemLink)}</nav>
      <div className="flex items-center gap-2">
        <PreferenceControls />
        <button type="button" id="mobile-nav-toggle" className="icon-button lg:hidden" aria-controls={open ? 'mobile-nav' : undefined} aria-expanded={open}
          aria-label={locale === 'vi' ? 'Menu điều hướng' : 'Navigation menu'} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </div>
    {open && <div id="mobile-nav" className="absolute inset-x-0 top-full border-b border-[var(--border)] bg-[var(--page)] lg:hidden">
      <div className="container-page border-t border-[var(--border)] py-4">
        <nav className="grid grid-cols-2 gap-2" aria-label={locale === 'vi' ? 'Menu di động' : 'Mobile navigation'}>{mainNavigation.map(itemLink)}</nav>
      </div>
    </div>}
  </header>
}

function PortfolioFooter({ landing }) {
  const { t } = usePreferences()
  return <footer className="border-t border-[var(--border)]">
    <div className="container-page grid gap-8 py-10 md:grid-cols-[1fr_1fr_auto]">
      <div>
        <Logo landing={landing} />
        <p className="mt-3 max-w-xs text-sm leading-6 text-[var(--soft)]">{t('footer.description')}</p>
      </div>
      <nav aria-label={t('footer.explore')} className="grid grid-cols-2 gap-2 text-sm text-[var(--soft)]">
        {footerNavigation.map(({ section, labelKey }) => <SectionLink key={section} section={section} landing={landing}
          className="hover:text-[var(--fg)]">{t(labelKey)}</SectionLink>)}
      </nav>
      <div><p className="text-sm font-semibold">{t('footer.connect')}</p><SocialLinks /></div>
    </div>
    <div className="container-page flex items-center justify-between gap-4 border-t border-[var(--border)] py-3 text-sm text-[var(--muted)]">
      <p>© 2026 MinLD</p>
      <button type="button" className="icon-button" aria-label={t('footer.scrollTop')} onClick={() => window.scrollTo({ top: 0 })}><ArrowUp size={17} /></button>
    </div>
  </footer>
}

export function PortfolioShell({ children }) {
  const path = stripLocale(usePathname() ?? '/').replace(/\/$/, '') || '/'
  const landing = path === '/'
  const { locale } = usePreferences()
  return <>
    <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:rounded focus:bg-[var(--action-bg)] focus:p-2 focus:text-[var(--action-fg)]">{locale === 'vi' ? 'Đến nội dung' : 'Skip to content'}</a>
    <PortfolioHeader key={path} path={path} landing={landing} />
    <main id="main-content" className="min-h-[60vh]">{children}</main>
    <PortfolioFooter landing={landing} />
  </>
}
