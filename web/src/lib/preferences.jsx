'use client'

import { createContext, useContext, useEffect, useMemo, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { messages } from '@/i18n/messages'
import { localizedPath, locales, routeLocale } from './locale-routing'

export { locales }

const Preferences = createContext(null)
const themeEvent = 'portfolio-preferences'
const themeKey = 'minld-theme'
const localeKey = 'minld-locale'
const themes = ['system', 'light', 'dark']

function readTheme() {
  const root = document.documentElement
  let theme = root.dataset.themePreference ?? 'dark'
  try {
    const saved = localStorage.getItem(themeKey)
    if (themes.includes(saved)) theme = saved
  } catch {
    // Keep the current theme when browser storage is unavailable.
  }
  return theme
}

function applyTheme(theme) {
  const root = document.documentElement
  const resolved = theme === 'system'
    ? (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
    : theme
  root.dataset.themePreference = theme
  root.dataset.theme = resolved
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', resolved === 'light' ? '#fafafa' : '#111111')
}

function subscribeToTheme(callback) {
  const media = matchMedia('(prefers-color-scheme: dark)')
  function sync() {
    applyTheme(readTheme())
    callback()
  }
  function storage(event) {
    if (event.key === themeKey || event.key === null) sync()
  }
  media.addEventListener('change', sync)
  window.addEventListener('storage', storage)
  window.addEventListener(themeEvent, callback)
  return () => {
    media.removeEventListener('change', sync)
    window.removeEventListener('storage', storage)
    window.removeEventListener(themeEvent, callback)
  }
}

const themeSnapshot = () => document.documentElement.dataset.theme ?? 'dark'
const serverTheme = () => 'dark'

function setTheme(theme) {
  if (!themes.includes(theme)) return
  try {
    localStorage.setItem(themeKey, theme)
  } catch {
    // Still apply the current tab's theme.
  }
  applyTheme(theme)
  window.dispatchEvent(new Event(themeEvent))
}

function setLocale(locale) {
  const { pathname, search, hash } = window.location
  if (!locales.includes(locale) || routeLocale(pathname) === locale) return
  // The content is already on the page. Keep local React state while changing the shareable URL.
  window.history.pushState(null, '', localizedPath(locale, pathname) + search + hash)
}

function getMessage(locale, key) {
  return key.split('.').reduce((value, segment) => value?.[segment], messages[locale])
}

export function PreferencesProvider({ children, initialLocale }) {
  const locale = routeLocale(usePathname()) ?? initialLocale
  const resolvedTheme = useSyncExternalStore(subscribeToTheme, themeSnapshot, serverTheme)

  useEffect(() => {
    applyTheme(readTheme())
    window.dispatchEvent(new Event(themeEvent))
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) {
      const url = new URL(canonical.href)
      url.pathname = localizedPath(locale, url.pathname)
      canonical.href = url.toString()
    }
    try {
      localStorage.setItem(localeKey, locale)
    } catch {
      // The URL still retains the current language.
    }
  }, [locale])

  const value = useMemo(() => ({
    locale,
    resolvedTheme,
    setTheme,
    setLocale,
    t: key => getMessage(locale, key) ?? getMessage('en', key) ?? key,
  }), [locale, resolvedTheme])
  return <Preferences.Provider value={value}>{children}</Preferences.Provider>
}

export function usePreferences() {
  return useContext(Preferences)
}
