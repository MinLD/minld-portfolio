'use client'

import { useCallback, useEffect, useRef, useState, useSyncExternalStore } from 'react'
import Link from 'next/link'
import { ArrowLeft, ArrowRight, ArrowUpRight, FolderKanban } from 'lucide-react'
import { mockProjects, mockProjectTags } from '@/mock/data'
import { projectCopy, projectProfile, projectTagName } from '@/mock/public-copy'
import { searchMatches, useCollection } from '@/lib/mock-state'
import { localizedPath } from '@/lib/locale-routing'
import { usePreferences } from '@/lib/preferences'
import { Media, PageIntro } from './public-primitives'

const pageSize = 10
const seedSlugs = new Set(mockProjects.map(project => project.slug))

function subscribeToLocation(callback) {
  window.addEventListener('popstate', callback)
  return () => window.removeEventListener('popstate', callback)
}

const readQuery = () => new URLSearchParams(window.location.search).get('q') ?? ''
const initialQuery = () => ''

export function Projects() {
  const query = useSyncExternalStore(subscribeToLocation, readQuery, initialQuery)
  return <ProjectCollection key={query} query={query} />
}

function cardStep(rail) {
  const [first, second] = rail.children
  return second ? second.offsetLeft - first.offsetLeft : rail.clientWidth
}

function scrollToCard(rail, left) {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  rail.scrollTo({ left, behavior: reducedMotion ? 'instant' : 'smooth' })
}

function ProjectCarousel({ children, count, vi }) {
  const railRef = useRef(null)
  const dragRef = useRef(null)
  const ignoreClick = useRef(false)
  const [position, setPosition] = useState({ left: 0, width: 100, previous: false, next: false })
  const canScroll = position.previous || position.next

  const syncPosition = useCallback(rail => {
    const { clientWidth, scrollWidth } = rail
    const max = scrollWidth - clientWidth
    const left = Math.max(0, Math.min(rail.scrollLeft, max))
    setPosition({
      left: scrollWidth ? (left / scrollWidth) * 100 : 0,
      width: scrollWidth ? (clientWidth / scrollWidth) * 100 : 100,
      previous: left > 1,
      next: left < max - 1,
    })
  }, [])

  useEffect(() => {
    const rail = railRef.current
    const observer = new ResizeObserver(() => syncPosition(rail))
    observer.observe(rail)
    return () => observer.disconnect()
  }, [count, syncPosition])

  function move(direction) {
    const rail = railRef.current
    scrollToCard(rail, rail.scrollLeft + direction * cardStep(rail))
  }

  function handleKeyDown(event) {
    if (event.target !== event.currentTarget || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }

  function startDrag(event) {
    if (!event.isPrimary || event.button !== 0) return
    ignoreClick.current = false
    if (event.pointerType !== 'mouse') return
    const rail = event.currentTarget
    if (rail.scrollWidth <= rail.clientWidth) return
    dragRef.current = { pointerId: event.pointerId, x: event.clientX, left: rail.scrollLeft, moved: false }
  }

  function drag(event) {
    const start = dragRef.current
    if (start?.pointerId !== event.pointerId) return
    const distance = event.clientX - start.x
    const rail = event.currentTarget
    if (!start.moved) {
      if (Math.abs(distance) < 6) return
      start.moved = true
      ignoreClick.current = true
      rail.dataset.dragging = 'true'
      rail.setPointerCapture(event.pointerId)
    }
    rail.scrollLeft = start.left - distance
  }

  function endDrag(event) {
    const start = dragRef.current
    if (start?.pointerId !== event.pointerId) return
    dragRef.current = null
    if (!start.moved) return
    const rail = event.currentTarget
    const step = cardStep(rail)
    const nearest = Math.round(rail.scrollLeft / step) * step
    delete rail.dataset.dragging
    scrollToCard(rail, nearest)
  }

  return <>
    <div className="relative">
      <div ref={railRef} id="project-carousel" role="region" tabIndex={0}
        aria-label={vi ? 'Dải dự án cuộn ngang' : 'Horizontally scrolling projects'}
        onKeyDown={handleKeyDown}
        onScroll={event => syncPosition(event.currentTarget)} onPointerDown={startDrag} onPointerMove={drag}
        onPointerUp={endDrag} onPointerCancel={endDrag} onLostPointerCapture={endDrag}
        onPointerLeave={event => { if (!dragRef.current?.moved) endDrag(event) }}
        onDragStart={event => event.preventDefault()}
        onClickCapture={event => {
          if (!event.detail || !ignoreClick.current) return
          ignoreClick.current = false
          event.preventDefault()
          event.stopPropagation()
        }}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain rounded-2xl select-none [scrollbar-width:none] sm:gap-6 data-[dragging=true]:snap-none data-[dragging=true]:cursor-grabbing focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--focus)] [&::-webkit-scrollbar]:hidden ${canScroll ? '[@media(pointer:fine)]:cursor-grab' : ''}`}>
        {children}
      </div>
      {position.next && <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-4 bg-linear-to-l from-[var(--bg)] to-transparent sm:w-6" />}
    </div>
    {count > 1 && <div className={`mt-5 flex items-center gap-5 ${canScroll ? '' : 'invisible'}`}>
      <div aria-hidden="true" className="relative h-1 flex-1 overflow-hidden rounded-full bg-[var(--surface)]">
        <div className="absolute inset-y-0 rounded-full bg-[var(--muted)]" style={{ left: `${position.left}%`, width: `${position.width}%` }} />
      </div>
      <div className="flex shrink-0 gap-2">
        <button type="button" aria-controls="project-carousel" aria-label={vi ? 'Dự án trước' : 'Previous project'}
          disabled={!position.previous} onClick={() => move(-1)} className="button size-11 rounded-full p-0">
          <ArrowLeft size={18} aria-hidden="true" />
        </button>
        <button type="button" aria-controls="project-carousel" aria-label={vi ? 'Dự án tiếp theo' : 'Next project'}
          disabled={!position.next} onClick={() => move(1)} className="button size-11 rounded-full p-0">
          <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
    </div>}
  </>
}

function ProjectCollection({ query }) {
  const { locale, t } = usePreferences()
  const vi = locale === 'vi'
  const [projects] = useCollection('projects', mockProjects)
  const [tags] = useCollection('project-tags', mockProjectTags)
  const [limit, setLimit] = useState(pageSize)
  const tagsById = new Map(tags.map(item => [item.id, item]))
  const projectStart = project => projectProfile(project).period?.start ?? project.createdAt?.slice(0, 7) ?? ''

  const matches = projects.filter(project => {
    if (project.status !== 'PUBLISHED') return false
    if (!query.trim()) return true
    const vietnamese = projectCopy(project, 'vi')
    const english = projectCopy(project, 'en')
    const projectTags = project.tags.map(item => tagsById.get(item.id)).filter(Boolean)
    return searchMatches(query, english.title, english.summary, english.content,
      vietnamese.title, vietnamese.summary, vietnamese.content,
      ...projectProfile(project).technologies.map(item => item.name),
      ...projectTags.flatMap(item => [item.name, projectTagName(item, 'vi')]))
  }).sort((a, b) => projectStart(b).localeCompare(projectStart(a)))

  return (
    <section id="projects" aria-labelledby="projects-heading" className="container-page py-12 sm:py-20">
      <PageIntro as="h2" id="projects-heading" title={t('projects.title')} description={t('projects.description')} singleLine />
      <p className="sr-only" role="status">{vi ? `Số dự án: ${matches.length}` : `${matches.length} projects`}</p>
      {matches.length > 0 ? (
        <ProjectCarousel count={Math.min(matches.length, limit)} vi={vi}>
          {matches.slice(0, limit).map(project => {
            const { title, summary } = projectCopy(project, locale)
            const projectTags = project.tags.map(item => tagsById.get(item.id)).filter(Boolean)
            const href = seedSlugs.has(project.slug)
              ? `/projects/${project.slug}/`
              : `/projects/preview/?slug=${encodeURIComponent(project.slug)}`
            return <article key={project.id} className={`panel min-w-0 shrink-0 snap-start overflow-hidden rounded-2xl ${matches.length === 1
              ? 'basis-full md:basis-[46%]'
              : matches.length === 2
                ? 'basis-[86%] sm:basis-[68%] lg:basis-[calc(50%-0.75rem)]'
                : 'basis-[86%] sm:basis-[68%] lg:basis-[45%]'}`}>
              <Link href={localizedPath(locale, href)} prefetch={false}
                className="group flex h-full cursor-inherit flex-col focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--focus)]">
                <div className="aspect-video overflow-hidden bg-[var(--surface)]">
                  {project.thumbnailUrl
                    ? <Media src={project.thumbnailUrl} alt="" sizes="(max-width: 639px) 86vw, (max-width: 1023px) 68vw, (max-width: 1280px) 45vw, 550px"
                      className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
                    : <FolderKanban aria-hidden="true" className="m-auto mt-[20%] size-10 text-[var(--muted)]" />}
                </div>
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="flex items-start justify-between gap-4 text-xl font-semibold">
                    <span className="min-w-0 wrap-break-word">{title}</span>
                    <span className="grid size-8 shrink-0 place-items-center rounded-full border border-[var(--border)] text-[var(--soft)] transition-colors group-hover:bg-[var(--action-bg)] group-hover:text-[var(--action-fg)]">
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </span>
                  </h3>
                  <p className="mt-3 leading-7 text-[var(--soft)]">{summary}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-5">
                    {projectTags.map(item => <span key={item.id} className="pill">{projectTagName(item, locale)}</span>)}
                  </div>
                </div>
              </Link>
            </article>
          })}
        </ProjectCarousel>
      ) : <p className="panel p-8 text-center text-[var(--muted)]">{vi ? 'Không tìm thấy dự án.' : 'No projects found.'}</p>}
      {matches.length > limit &&
        <div className="mt-8 text-center">
          <button type="button" className="button" onClick={() => setLimit(limit + pageSize)}>{vi ? 'Xem thêm dự án' : 'Show more projects'}</button>
        </div>}
    </section>
  )
}
