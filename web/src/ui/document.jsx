/* eslint-disable @next/next/no-head-element -- The document applies theme and intro preferences before first paint. */
import { introBootstrap } from '@/ui/intro-loader'

export const siteMetadata = {
  metadataBase: new URL('https://yunkhngn.dev'),
  title: { default: 'MinLD - Software Engineer Portfolio', template: '%s | MinLD' },
  authors: [{ name: 'MinLD' }],
  icons: { icon: '/favicon.svg' },
  manifest: '/site.webmanifest',
}

export const siteViewport = { themeColor: '#111111' }

const themeBootstrap = `{
  let theme = 'dark';
  try {
    const saved = localStorage.getItem('minld-theme');
    if (['dark', 'light', 'system'].includes(saved)) theme = saved;
  } catch {}
  const root = document.documentElement;
  root.dataset.themePreference = theme;
  root.dataset.theme = theme === 'system'
    ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme;
}`

export function Document({ locale = 'vi', intro = false, children }) {
  return (
    <html lang={locale} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: themeBootstrap + (intro ? introBootstrap : '') }} /></head>
      <body>{children}</body>
    </html>
  )
}
