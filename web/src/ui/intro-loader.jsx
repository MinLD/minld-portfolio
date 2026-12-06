import './intro-loader.css'

export const introBootstrap = `
try {
  const root = document.documentElement;
  const key = 'minld-intro-seen';
  if (['/vi/', '/en/', '/vi', '/en'].includes(location.pathname) && !location.hash &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches &&
      !sessionStorage.getItem(key)) {
    sessionStorage.setItem(key, '1');
    root.dataset.minldIntro = '';
    setTimeout(() => { delete root.dataset.minldIntro; }, 1150);
  }
} catch {}
`

export function IntroLoader() {
  return (
    <div className="minld-intro" style={{ display: 'none' }} aria-hidden="true">
      <span className="minld-intro-wordmark">
        {Array.from('MinLD', (letter, index) => (
          <span key={letter} style={{ '--intro-letter-index': index }}>{letter}</span>
        ))}
      </span>
    </div>
  )
}
