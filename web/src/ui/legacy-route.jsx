import { localizedPath } from '@/lib/locale-routing'

export function LegacyRoute({ path = '/', section = '', anchors = [] }) {
  const config = JSON.stringify({ path, section, anchors }).replaceAll('<', '\\u003c')
  const redirect = `{
    const { path, section, anchors } = ${config};
    let saved;
    try { saved = localStorage.getItem('minld-locale'); } catch {}
    const locale = saved === 'vi' || saved === 'en' ? saved : (navigator.language.toLowerCase().startsWith('vi') ? 'vi' : 'en');
    const anchor = location.hash.slice(1);
    const hash = section && !anchors.includes(anchor) ? '#' + section : location.hash;
    location.replace('/' + locale + path + location.search + hash);
  }`
  const destination = `${path}${section ? `#${section}` : ''}`

  return <main className="container-page grid min-h-screen content-center justify-items-center gap-5 py-12 text-center">
    <script dangerouslySetInnerHTML={{ __html: redirect }} />
    <h1 className="font-serif text-5xl font-semibold">MinLD</h1>
    <div className="flex flex-wrap justify-center gap-3">
      <a className="button" href={localizedPath('vi', destination)} hrefLang="vi" lang="vi">Tiếng Việt</a>
      <a className="button" href={localizedPath('en', destination)} hrefLang="en" lang="en">English</a>
    </div>
  </main>
}
