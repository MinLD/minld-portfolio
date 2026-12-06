import { X } from 'lucide-react'

export function PageIntro({ eyebrow, title, description, id, singleLine = false, as: Heading = 'h1' }) {
  const titleSize = singleLine
    ? 'whitespace-nowrap text-[clamp(1.25rem,6vw,5.7rem)]'
    : 'text-[clamp(2.9rem,8vw,5.7rem)]'

  return <div className={`mx-auto mb-10 text-center sm:mb-14 ${singleLine ? 'max-w-6xl' : 'max-w-3xl'}`}>
    {eyebrow && <p className="section-label">{eyebrow}</p>}
    <Heading id={id} className={`mt-4 font-serif leading-[1.04] font-semibold tracking-tight ${titleSize}`}>{title}</Heading>
    {description && <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-[var(--soft)] sm:text-lg">{description}</p>}
  </div>
}

export function Media({ src, alt, srcSet, sizes, eager = false, className, width = 1200, height = 675 }) {
  const localMock = src.startsWith('/mock/') && src.endsWith('.webp')
  const responsiveSources = srcSet ?? (localMock ? `${src.replace(/\.webp$/, '-480.webp')} 480w, ${src} 1200w` : undefined)
  // The export serves pre-sized WebP media directly. Demo uploads can also be data URLs.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={src} srcSet={responsiveSources} sizes={responsiveSources ? sizes : undefined} alt={alt} width={width} height={height}
    loading={eager ? 'eager' : 'lazy'} decoding="async" className={className} />
}

export function Field({ label, className = '', children }) {
  return <label className={`block ${className}`}>
    <span className="mb-2 block text-sm font-semibold">{label}</span>
    {children}
  </label>
}

export function DialogTitle({ id, children, closeLabel, onClose }) {
  return <div className="flex items-center justify-between gap-4">
    <h2 id={id} className="text-lg font-semibold">{children}</h2>
    <button type="button" className="icon-button" aria-label={closeLabel} onClick={onClose}><X size={20} /></button>
  </div>
}
