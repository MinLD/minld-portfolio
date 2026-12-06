'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { ArrowLeft, ExternalLink, Github } from 'lucide-react'
import { mockProjects, mockProjectTags, mockTechnologies } from '@/mock/data'
import { formatProjectPeriod, projectCopy, projectProfile, projectTagName } from '@/mock/public-copy'
import { externalUrl, useCollection } from '@/lib/mock-state'
import { localizedPath } from '@/lib/locale-routing'
import { usePreferences } from '@/lib/preferences'
import { Media } from './public-primitives'

const demoVideos = new Set(['dprental', 'lutest', 'cinefluent', 'hope-vn'])

function ProjectVideo({ slug, locale }) {
  const vi = locale === 'vi'
  const path = `/demos/${slug}`
  const poster = slug === 'hope-vn' || slug === 'dprental' ? `/mock/${slug}.webp` : `${path}.webp`
  const title = vi ? 'Video demo' : 'Demo video'
  const hasIllustrationCaptions = slug === 'cinefluent'
  const description = vi
    ? 'Clip minh họa từ ảnh giao diện của dự án, có phụ đề tiếng Việt và tiếng Anh.'
    : 'A short walkthrough made from project screenshots, with Vietnamese and English captions.'

  return <section aria-labelledby="project-demo" className="mt-8 border-t border-[var(--border)] pt-7">
    <h2 id="project-demo" className="mb-4 text-2xl font-semibold">{title}</h2>
    <video className="aspect-video w-full rounded-xl border border-[var(--border)] bg-black" aria-label={title}
      aria-describedby={hasIllustrationCaptions ? 'project-demo-description' : undefined}
      poster={poster} preload="none" controls playsInline>
      <source src={`${path}.mp4`} type="video/mp4" />
      {hasIllustrationCaptions && <track label="Tiếng Việt" kind="captions" srcLang="vi" src={`${path}.vi.vtt`} default={vi} />}
      {hasIllustrationCaptions && <track label="English" kind="captions" srcLang="en" src={`${path}.en.vtt`} default={!vi} />}
      <a href={`${path}.mp4`}>{title}</a>
    </video>
    {hasIllustrationCaptions && <p id="project-demo-description" className="mt-3 text-sm leading-6 text-[var(--muted)]">{description}</p>}
  </section>
}

function ProjectScreenshots({ screenshots, locale }) {
  const vi = locale === 'vi'
  return <section aria-labelledby="project-screenshots" className="mt-8 border-t border-[var(--border)] pt-7">
    <h2 id="project-screenshots" className="mb-4 text-2xl font-semibold">{vi ? 'Ảnh giao diện' : 'Screenshots'}</h2>
    <div className="grid gap-4 sm:grid-cols-2">
      {screenshots.map(({ src, width, height, title }, index) => <figure key={src}
        className={`panel min-w-0 overflow-hidden ${index === 0 && screenshots.length > 2 ? 'sm:col-span-2' : ''}`}>
        <a href={src} target="_blank" rel="noreferrer" className="block focus-visible:outline-offset-[-3px]"
          aria-label={vi ? `Mở ảnh ${title[locale]}` : `Open ${title[locale]} screenshot`}>
          <Media src={src} alt="" width={width} height={height} sizes="(max-width: 640px) 94vw, 920px" className="block h-auto w-full" />
        </a>
        <figcaption className="px-4 py-3 text-sm text-[var(--soft)]">{title[locale]}</figcaption>
      </figure>)}
    </div>
  </section>
}

export function ProjectPreview() {
  const slug = useSearchParams().get('slug')
  return <ProjectDetail key={slug} slug={slug} />
}

export function ProjectDetail({ slug }) {
  const { locale, t } = usePreferences()
  const vi = locale === 'vi'
  const [projects] = useCollection('projects', mockProjects)
  const [tags] = useCollection('project-tags', mockProjectTags)
  const [technologies] = useCollection('technologies', mockTechnologies)
  const project = projects.find(item => item.slug === slug && item.status === 'PUBLISHED')
  const copy = project && projectCopy(project, locale)
  const projectTags = tags.filter(item => project?.tags.some(tag => tag.id === item.id))
  const profile = project && projectProfile(project, technologies)
  const period = formatProjectPeriod(profile?.period, locale)
  const source = externalUrl(project?.sourceUrl || project?.githubUrl)
  const demo = externalUrl(profile?.demoUrl)

  return (
    <article className="container-page py-10 sm:py-16">
      <Link href={`${localizedPath(locale)}#projects`} className="button mb-7"><ArrowLeft size={17} />{t('nav.projects')}</Link>
      {!project ? <h1 className="text-3xl font-semibold">{vi ? 'Không tìm thấy dự án' : 'Project not found'}</h1> : <>
        <header className="panel relative isolate grid min-h-72 content-end overflow-hidden rounded-2xl bg-zinc-950 p-6 text-white sm:min-h-105 sm:p-10 lg:p-12">
          {project.thumbnailUrl && <>
            <Media src={project.thumbnailUrl} alt="" sizes="(max-width: 1280px) 94vw, 1200px" eager
              className="absolute inset-0 -z-20 size-full object-cover" />
            <div className="absolute inset-0 -z-10 bg-linear-to-t from-black via-black/80 to-black/40" />
          </>}
          <h1 className="max-w-4xl font-serif text-4xl leading-tight font-semibold wrap-anywhere sm:text-6xl">{copy.title}</h1>
          <p className="mt-4 max-w-3xl text-base leading-7 wrap-anywhere text-white/90 sm:text-lg">{copy.summary}</p>
          {(source || demo) && <div className="mt-5 flex flex-wrap gap-3">
            {source && <a href={source} target="_blank" rel="noreferrer" className="button"><Github size={17} />{vi ? 'Mã nguồn' : 'Source code'}</a>}
            {demo && <a href={demo} target="_blank" rel="noreferrer" className="button"><ExternalLink size={17} />{vi ? 'Bản demo' : 'Live demo'}</a>}
          </div>}
        </header>
        <div className="mt-8 grid gap-8 lg:grid-cols-[17rem_minmax(0,1fr)]">
          <aside className="panel h-fit space-y-5 p-5 lg:sticky lg:top-22">
            <h2 className="text-lg font-semibold">{vi ? 'Thông tin dự án' : 'Project details'}</h2>
            {(period || profile.role?.[locale]) && <dl className="space-y-3 text-sm">
              {period && <div><dt className="text-[var(--muted)]">{vi ? 'Thời gian' : 'Period'}</dt><dd className="mt-1">{period}</dd></div>}
              {profile.role?.[locale] && <div><dt className="text-[var(--muted)]">{vi ? 'Vai trò' : 'Role'}</dt><dd className="mt-1">{profile.role[locale]}</dd></div>}
            </dl>}
            {profile.technologies.length > 0 && <section>
              <h3 className="mb-2 font-semibold">{vi ? 'Công nghệ' : 'Tech stack'}</h3>
              <ul className="flex flex-wrap gap-2">{profile.technologies.map(item => <li className="pill" key={item.id}>{item.name}</li>)}</ul>
            </section>}
            {projectTags.length > 0 && <section>
              <h3 className="mb-2 font-semibold">{vi ? 'Thẻ dự án' : 'Project tags'}</h3>
              <div className="flex flex-wrap gap-2">{projectTags.map(item => <span className="pill" key={item.id}>{projectTagName(item, locale)}</span>)}</div>
            </section>}
          </aside>
          <div className="min-w-0">
            <section aria-labelledby="project-overview" className="mb-8">
              <h2 id="project-overview" className="mb-4 text-2xl font-semibold">{vi ? 'Tổng quan' : 'Overview'}</h2>
              <p className="leading-8 whitespace-pre-wrap wrap-anywhere text-[var(--soft)]">{copy.content || copy.summary}</p>
            </section>
            {profile.screenshots?.length > 0 && <ProjectScreenshots screenshots={profile.screenshots} locale={locale} />}
            {demoVideos.has(project.slug) && <ProjectVideo slug={project.slug} locale={locale} />}
          </div>
        </div>
      </>}
    </article>
  )
}
