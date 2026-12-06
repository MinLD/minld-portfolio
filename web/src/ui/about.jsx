'use client'

import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { aboutContent } from '@/config/about/content'
import { usePreferences } from '@/lib/preferences'
import { Media } from './public-primitives'

const sectionIds = aboutContent.vi.map(section => section.id)

export function About() {
  const { locale, t } = usePreferences()
  const sections = aboutContent[locale] ?? aboutContent.vi
  const [active, setActive] = useState('story')

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      const current = entries.find(entry => entry.isIntersecting)
      if (current) setActive(current.target.id)
    }, { rootMargin: '-20% 0px -45% 0px' })
    sectionIds.forEach(id => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })
    return () => observer.disconnect()
  }, [])

  const visual = sections.find(section => section.id === active) ?? sections[0]
  return <section id="about" aria-labelledby="about-heading" className="container-page py-12 sm:py-20">
    <h2 id="about-heading" className="sr-only">{t('nav.about')}</h2>
    <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(260px,0.58fr)] lg:gap-16">
      <div>
        <nav className="mb-12 flex flex-wrap gap-2" aria-label={t('nav.about')}>
          {sections.map(section => <a key={section.id} href={`#${section.id}`}
            aria-current={active === section.id ? 'location' : undefined}
            className={`button text-xs ${active === section.id ? 'bg-[var(--surface)]' : ''}`}>{section.label}</a>)}
        </nav>
        {sections.map(section => <section key={section.id} id={section.id} className="border-b border-[var(--border)] pb-14 not-first:pt-14">
          <Media src={section.image} alt={section.alt}
            className={`mb-6 aspect-[5/3] w-full rounded-xl object-cover lg:hidden ${section.imageClassName ?? ''}`} />
          <h3 className="font-serif text-5xl font-semibold tracking-tight sm:text-6xl">{section.title}</h3>
          {section.body && <div className="mt-7 space-y-5 text-lg leading-8 text-[var(--soft)]">
            {section.body.map(text => <p key={text}>{text}</p>)}
          </div>}
          {section.quote && <blockquote className="mt-8 border-l-2 border-[var(--focus)] pl-5 font-serif text-2xl italic">{section.quote}</blockquote>}
          {section.timeline && <ol className="mt-8 space-y-8 border-l border-[var(--border)] pl-6">
            {section.timeline.map(item => <li key={item.title}>
              <p className="section-label mb-1 leading-relaxed tracking-wider">{item.period}</p>
              <h4 className="mt-2 text-lg font-semibold">{item.title}</h4>
              <p className="mt-1 text-sm text-[var(--muted)]">{item.role}</p>
              <ul className="mt-3 list-disc space-y-2 pl-4 leading-7 text-[var(--soft)]">{item.text.map(text => <li key={text}>{text}</li>)}</ul>
            </li>)}
          </ol>}
          {section.groups && <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {section.groups.map(group => <div className="panel p-4" key={group.name}>
              <h4 className="text-sm font-semibold">{group.name}</h4>
              <ul className="mt-3 flex flex-wrap gap-2">{group.items.map(skill => <li key={skill} className="pill">{skill}</li>)}</ul>
            </div>)}
          </div>}
          {section.actions && <div className="mt-6 flex flex-wrap gap-2">
            {section.actions.map(action => <a key={action.label} href={action.href} className="button">{action.label}<ArrowUpRight size={15} /></a>)}
          </div>}
        </section>)}
      </div>
      <aside className="hidden self-start lg:sticky lg:top-24 lg:block">
        <Media src={visual.image} alt={visual.alt}
          className={`aspect-[4/5] w-full rounded-xl object-cover ${visual.imageClassName ?? ''}`} />
        <p className="section-label mt-4">{visual.label}</p>
      </aside>
    </div>
  </section>
}
