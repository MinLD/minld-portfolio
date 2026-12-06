'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { Check, ChevronDown } from 'lucide-react'
import { locales, usePreferences } from '@/lib/preferences'

const names = { vi: 'Tiếng Việt', en: 'English' }

export function LanguageFlag({ code }) {
  return (
    <svg viewBox={code === 'vi' ? '0 0 60 40' : '0 0 60 30'}
      className="h-4 w-5 shrink-0 overflow-hidden rounded-[2px]"
      aria-hidden="true" focusable="false">
      {code === 'vi' ? (
        <>
          <path fill="#da251d" d="M0 0h60v40H0z" />
          <path fill="#ff0" d="m30 7 3.1 9.5h10L35 22.4l3.1 9.5-8.1-5.9-8.1 5.9 3.1-9.5-8.1-5.9h10z" />
        </>
      ) : (
        <>
          <path fill="#012169" d="M0 0h60v30H0z" />
          <path fill="none" stroke="#fff" strokeWidth="6" d="m0 0 60 30M60 0 0 30" />
          <path fill="#c8102e" d="M0 0v2.24L25.52 15H30L0 0Zm60 0h-4.48L30 12.76V15L60 0Zm0 30v-2.24L34.48 15H30l30 15ZM0 30h4.48L30 17.24V15L0 30Z" />
          <path stroke="#fff" strokeWidth="10" d="M30 0v30M0 15h60" />
          <path stroke="#c8102e" strokeWidth="6" d="M30 0v30M0 15h60" />
        </>
      )}
    </svg>
  )
}

export function LanguageSwitcher() {
  const { locale, setLocale, t } = usePreferences()
  const [open, setOpen] = useState(false)
  const wrapperRef = useRef(null)
  const triggerRef = useRef(null)
  const menuRef = useRef(null)
  const triggerId = useId()
  const menuId = useId()
  const initialFocus = useRef('checked')

  useEffect(() => {
    if (!open) return
    const items = menuRef.current?.querySelectorAll('[role="menuitemradio"]')
    const choice = initialFocus.current
    const target = choice === 'first' ? items?.[0]
      : choice === 'last' ? items?.[items.length - 1]
        : menuRef.current?.querySelector('[aria-checked="true"]')
    target?.focus({ preventScroll: true })

    function closeOnOutsidePointer(event) {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false)
    }
    function closeOnBlur(event) {
      if (!wrapperRef.current?.contains(event.target)) setOpen(false)
    }
    document.addEventListener('pointerdown', closeOnOutsidePointer)
    document.addEventListener('focusin', closeOnBlur)
    return () => {
      document.removeEventListener('pointerdown', closeOnOutsidePointer)
      document.removeEventListener('focusin', closeOnBlur)
    }
  }, [open])

  function openMenu(focus = 'checked') {
    initialFocus.current = focus
    setOpen(true)
  }

  function closeAndRestoreFocus() {
    setOpen(false)
    triggerRef.current?.focus({ preventScroll: true })
  }

  function onMenuKeyDown(event) {
    if (event.key === 'Escape' || (event.key === 'Tab' && event.shiftKey)) {
      event.preventDefault()
      closeAndRestoreFocus()
      return
    }
    if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const items = Array.from(menuRef.current?.querySelectorAll('[role="menuitemradio"]') ?? [])
    const current = items.indexOf(document.activeElement)
    const index = event.key === 'Home' ? 0
      : event.key === 'End' ? items.length - 1
        : (current + (event.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length
    items[index]?.focus({ preventScroll: true })
  }

  return (
    <div className="relative shrink-0" ref={wrapperRef}>
      <button type="button" className="button h-10 w-19 justify-between gap-1 px-2 sm:w-24" id={triggerId} ref={triggerRef}
        aria-label={`${t('language.label')}: ${names[locale]}`} aria-haspopup="menu" aria-expanded={open}
        aria-controls={open ? menuId : undefined} onClick={() => open ? setOpen(false) : openMenu()}
        onKeyDown={event => {
          if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
            event.preventDefault()
            openMenu(event.key === 'ArrowDown' ? 'first' : 'last')
          }
        }}>
        <LanguageFlag code={locale} />
        <span className="font-mono text-xs uppercase">{locale}</span>
        <ChevronDown size={14} aria-hidden="true" className={`shrink-0 motion-safe:transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <div ref={menuRef} id={menuId} role="menu" aria-labelledby={triggerId} onKeyDown={onMenuKeyDown}
          className="panel absolute end-0 top-full z-50 mt-2 w-44 space-y-1 p-1.5 shadow-lg">
          {locales.map(code => (
            <button key={code} type="button" role="menuitemradio" aria-checked={locale === code} tabIndex={-1}
              className="flex min-h-10 w-full cursor-pointer items-center gap-2 rounded-md px-2 text-start text-sm hover:bg-[var(--surface)] focus:bg-[var(--surface)]"
              onClick={() => {
                setLocale(code)
                closeAndRestoreFocus()
              }}>
              <LanguageFlag code={code} />
              <span lang={code} className="flex-1 whitespace-nowrap">{names[code]}</span>
              {locale === code && <Check size={16} className="shrink-0" aria-hidden="true" />}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}
