'use client'

import { ArrowUpRight } from 'lucide-react'
import { usePreferences } from '@/lib/preferences'
import { Network } from './network'
import { SocialLinks } from './portfolio-shell'

export function Home() {
  const { t } = usePreferences()
  return <section id="home" aria-labelledby="hero-heading"
    className="relative grid min-h-[calc(100svh-4rem)] place-items-center overflow-hidden px-5 py-20 text-center">
    <Network />
    <div className="relative mx-auto max-w-4xl">
      <h1 id="hero-heading" className="font-serif text-[clamp(4.5rem,12vw,8.1rem)] leading-none font-bold tracking-[-0.065em]">Luân Đỗ</h1>
      <p className="mt-8 inline-flex rounded-full border border-[var(--border)] bg-[var(--panel)] px-4 py-2 font-mono text-xs text-[var(--soft)]">
        {t('home.developerRole')}
      </p>
      <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-[var(--soft)] sm:text-lg">{t('home.description')}</p>
      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <a href="#resume" className="button-primary rounded-full px-6">{t('home.resume')} <ArrowUpRight size={17} /></a>
        <a href="#projects" className="button rounded-full px-5">{t('nav.projects')}</a>
      </div>
      <div className="mt-6 flex justify-center"><SocialLinks /></div>
    </div>
  </section>
}
