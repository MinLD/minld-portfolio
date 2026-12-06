'use client'

import Link from 'next/link'
import { ArrowUpRight, FolderKanban, Zap } from 'lucide-react'
import { useCollection } from '@/lib/mock-state'
import { usePreferences } from '@/lib/preferences'
import { localizedPath } from '@/lib/locale-routing'
import { AdminHeading } from './admin-primitives'

export function Dashboard({ projectSeed, momentSeed }) {
  const { t, locale } = usePreferences()
  const [projects] = useCollection('projects', projectSeed)
  const [moments] = useCollection('moments', momentSeed)
  const published = records => records.filter(record => record.status === 'PUBLISHED').length
  const cards = [
    { title: t('admin.projects'), value: projects.length, count: published(projects), icon: FolderKanban, href: '/admin/projects/' },
    { title: t('admin.moments'), value: moments.length, count: published(moments), icon: Zap, href: '/admin/moments/' },
  ]

  return <>
    <AdminHeading title={t('admin.dashboard')} description={locale === 'vi'
      ? 'Dữ liệu demo được lưu trên trình duyệt này.'
      : 'Demo content is stored in this browser.'} />
    <div className="grid gap-4 sm:grid-cols-2">
      {cards.map(({ title, value, count, icon: Icon, href }) => (
        <article key={title} className="panel p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-sm font-semibold">{title}</h2><Icon size={19} className="text-[var(--muted)]" />
          </div>
          <p className="mt-4 text-4xl font-semibold">{value}</p>
          {href && <Link href={localizedPath(locale, href)} className="mt-3 inline-flex items-center gap-2 text-sm text-[var(--soft)] hover:text-[var(--fg)]">
            {count} {t('admin.published')}<ArrowUpRight size={15} />
          </Link>}
        </article>
      ))}
    </div>
  </>
}
