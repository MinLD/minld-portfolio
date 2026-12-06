export const locales = ['vi', 'en']

export function routeLocale(pathname) {
  const segment = pathname?.split('/')[1]
  return locales.includes(segment) ? segment : null
}

export function stripLocale(pathname = '/') {
  const locale = routeLocale(pathname)
  return locale ? pathname.slice(locale.length + 1) || '/' : pathname
}

export function localizedPath(locale, path = '/') {
  return `/${locale}${stripLocale(path)}`
}

export function localeAlternates(locale, path = '/') {
  return {
    canonical: localizedPath(locale, path),
    languages: Object.fromEntries(locales.map(code => [code, localizedPath(code, path)])),
  }
}
