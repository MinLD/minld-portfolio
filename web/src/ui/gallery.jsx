'use client'

import { useEffect, useMemo, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Grid2x2, Grid3x3, Images } from 'lucide-react'
import { mockMoments, mockMomentTags } from '@/mock/data'
import { galleryPhotos } from '@/mock/gallery-photos'
import { momentCaption, momentImageAlt } from '@/mock/public-copy'
import { useCollection } from '@/lib/mock-state'
import { usePreferences } from '@/lib/preferences'
import { DialogTitle, Media, PageIntro } from './public-primitives'

const pageSize = 8
const albumPhotosPerMoment = 3
const layouts = [
  { id: 'locket', icon: Images, label: 'Locket', grid: 'grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4', shape: 'aspect-square' },
  { id: 'three', icon: Grid3x3, label: '3 columns', vi: '3 cột', grid: 'grid-cols-2 gap-3 sm:grid-cols-3 md:gap-5', shape: 'aspect-[4/3]' },
  { id: 'two', icon: Grid2x2, label: '2 columns', vi: '2 cột', grid: 'grid-cols-1 gap-4 sm:grid-cols-2 md:gap-5', shape: 'aspect-video' },
]

function photoRank(id) {
  let hash = 2166136261
  for (const character of id) hash = Math.imul(hash ^ character.codePointAt(0), 16777619)
  hash = Math.imul(hash ^ (hash >>> 16), 0x85ebca6b)
  return (hash ^ (hash >>> 13)) >>> 0
}

function orderPhotos(photos) {
  return photos
    .map(photo => ({ photo, rank: photoRank(photo.id) }))
    .sort((a, b) => a.rank - b.rank || a.photo.id.localeCompare(b.photo.id, 'en'))
    .map(({ photo }) => photo)
}

const orderedAlbum = orderPhotos(galleryPhotos)
const sampleImageUrls = new Set(mockMoments.flatMap(moment => moment.images.map(image => image.url)))

function mixPhotos(album, moments) {
  const mixed = []
  let nextMoment = 0
  album.forEach((photo, index) => {
    mixed.push(photo)
    if ((index + 1) % albumPhotosPerMoment === 0 && nextMoment < moments.length) {
      mixed.push(moments[nextMoment++])
    }
  })
  return mixed.concat(moments.slice(nextMoment))
}

function isBackdropEvent(event) {
  if (event.target !== event.currentTarget) return false
  const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect()
  return event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom
}

export function Gallery() {
  const { locale, t } = usePreferences()
  const vi = locale === 'vi'
  const [moments] = useCollection('moments', mockMoments)
  const [tags] = useCollection('moment-tags', mockMomentTags)
  const [layout, setLayout] = useState(layouts[0])
  const [limit, setLimit] = useState(pageSize)
  const [activeId, setActiveId] = useState(null)
  const dialog = useRef(null)
  const pressedBackdrop = useRef(false)
  const tagNames = new Map(tags.map(item => [item.id, item.name]))

  const photos = useMemo(() => {
    const album = orderedAlbum.map(photo => ({ ...photo, id: `album:${photo.id}`, alt: photo.alt[locale] ?? photo.alt.en }))
    const momentPhotos = moments
      .filter(moment => moment.status === 'PUBLISHED')
      .flatMap(moment => {
        const caption = momentCaption(moment, locale)
        return moment.images
          .filter(image => !sampleImageUrls.has(image.url))
          .map(image => ({
            id: `moment:${moment.id}:${image.id}`,
            url: image.url,
            caption,
            tags: moment.tags,
            alt: momentImageAlt(image, locale) || caption,
          }))
      })
    return mixPhotos(album, orderPhotos(momentPhotos))
  }, [locale, moments])

  const activeIndex = photos.findIndex(photo => photo.id === activeId)
  const selected = photos[activeIndex]
  const selectedTags = selected?.tags?.filter(tag => tagNames.has(tag.id)) ?? []
  const sizes = layout.id === 'two'
    ? '(max-width: 639px) calc(100vw - 40px), (max-width: 1280px) 45vw, 600px'
    : layout.id === 'three'
      ? '(max-width: 639px) 45vw, (max-width: 1280px) 31vw, 400px'
      : '(max-width: 639px) 45vw, (max-width: 1023px) 31vw, (max-width: 1280px) 24vw, 300px'

  useEffect(() => {
    if (activeId !== null && activeIndex === -1) dialog.current?.close()
  }, [activeId, activeIndex])

  function open(id) {
    setActiveId(id)
    dialog.current.showModal()
  }

  function move(offset) {
    setActiveId(id => {
      const index = photos.findIndex(photo => photo.id === id)
      return index === -1 ? id : photos[(index + photos.length + offset) % photos.length].id
    })
  }

  function handlePreviewKeys(event) {
    if (photos.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return
    event.preventDefault()
    move(event.key === 'ArrowRight' ? 1 : -1)
  }

  return (
    <section id="gallery" aria-labelledby="gallery-heading" className="container-page py-12 sm:py-20">
      <PageIntro as="h2" id="gallery-heading" eyebrow={t('gallery.eyebrow')} title={t('gallery.title')} description={t('gallery.description')} />
      <div className="mb-4 flex justify-end">
        <div className="inline-flex gap-0.5 rounded-xl border border-[var(--border)] bg-[var(--panel)] p-1"
          role="group" aria-label={vi ? 'Bố cục ảnh' : 'Photo layout'}>
          {layouts.map(option => <button key={option.id} type="button" aria-label={vi ? option.vi ?? option.label : option.label}
            aria-pressed={layout.id === option.id} className="icon-button aria-pressed:bg-[var(--surface)] aria-pressed:text-[var(--fg)]"
            onClick={() => setLayout(option)}><option.icon size={20} /></button>)}
        </div>
      </div>
      <p className="sr-only" role="status">{vi ? `Số ảnh: ${photos.length}` : `${photos.length} photos`}</p>
      {photos.length > 0 ? (
        <div className={`grid ${layout.grid}`}>
          {photos.slice(0, limit).map(({ id, url, thumbnailUrl, thumbnailWidth, width, height, alt }) => (
            <button type="button" key={id} className={`group relative min-w-0 cursor-zoom-in overflow-hidden rounded-xl bg-[var(--panel)] ${layout.shape}`}
              aria-label={`${vi ? 'Xem ảnh' : 'View photo'}: ${alt}`} onClick={() => open(id)}>
              <Media src={thumbnailUrl ?? url} alt="" sizes={sizes} width={thumbnailWidth}
                height={thumbnailWidth ? Math.round(height * thumbnailWidth / width) : undefined}
                className="size-full object-cover motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:scale-105" />
            </button>
          ))}
        </div>
      ) : <p className="panel p-8 text-center text-[var(--muted)]">{vi ? 'Không tìm thấy ảnh.' : 'No photos found.'}</p>}
      {photos.length > limit && <div className="mt-7 text-center">
        <button type="button" className="button" onClick={() => setLimit(limit + pageSize)}>{vi ? 'Xem thêm ảnh' : 'Show more photos'}</button>
      </div>}

      <dialog ref={dialog} aria-labelledby="photo-preview-title"
        className="panel fixed inset-0 m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-4xl overflow-auto p-4 text-[var(--fg)] sm:p-6"
        onPointerDown={event => { pressedBackdrop.current = event.button === 0 && isBackdropEvent(event) }}
        onClick={event => {
          if (pressedBackdrop.current && isBackdropEvent(event)) event.currentTarget.close()
          pressedBackdrop.current = false
        }}
        onClose={() => setActiveId(null)} onKeyDown={handlePreviewKeys}>
        <DialogTitle id="photo-preview-title" closeLabel={vi ? 'Đóng ảnh' : 'Close photo'} onClose={() => dialog.current.close()}>
          {vi ? 'Xem ảnh' : 'Photo preview'}{selected ? ` · ${activeIndex + 1} / ${photos.length}` : ''}
        </DialogTitle>
        {selected && <>
          <Media src={selected.url} alt={selected.alt} sizes="(max-width: 900px) 90vw, 840px" width={selected.width} height={selected.height}
            eager className="mt-3 max-h-[60dvh] w-full rounded-lg bg-[var(--bg)] object-contain" />
          {selected.caption && <p className="mt-4 leading-7 wrap-anywhere text-[var(--soft)]">{selected.caption}</p>}
          {selectedTags.length > 0 && <div className="mt-3 flex flex-wrap gap-2">
            {selectedTags.map(item => <span className="pill" key={item.id}>{tagNames.get(item.id)}</span>)}
          </div>}
          {photos.length > 1 && <div className="mt-4 flex justify-between gap-2">
            <button type="button" className="button" onClick={() => move(-1)}><ChevronLeft size={18} />{vi ? 'Ảnh trước' : 'Previous'}</button>
            <button type="button" className="button" onClick={() => move(1)}>{vi ? 'Ảnh sau' : 'Next'}<ChevronRight size={18} /></button>
          </div>}
        </>}
      </dialog>
    </section>
  )
}
