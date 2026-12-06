'use client'

import { useState } from 'react'
import { usePreferences } from '@/lib/preferences'
import { createDemoId, externalUrl } from '@/lib/mock-state'
import { readDemoImage, writeError } from '@/lib/demo-image'
import { Field } from '../public-primitives'
import { AdminModal, FormActions, ImageUpload, RelationChoices, StatusSelect } from './admin-primitives'

function dateInput(value) {
  if (!value) return ''
  const date = new Date(value)
  return new Date(date.valueOf() - date.getTimezoneOffset() * 60000).toISOString().slice(0, 16)
}

export function ContentEditor({ entry, type, labels, choices, onClose, onSave }) {
  const { locale, t } = usePreferences()
  const vi = locale === 'vi'
  const project = type === 'projects'
  const [error, setError] = useState('')
  const [pending, setPending] = useState(false)
  const existingImage = project ? entry?.thumbnailUrl : entry?.images?.[0]?.url

  async function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const get = (name) => String(data.get(name) ?? '').trim()
    const group = (name) => {
      const ids = new Set(data.getAll(name))
      return choices[name].filter(item => ids.has(item.id))
    }
    const title = get('title')
    const summary = get('summary')
    const content = get('content')
    const status = get('status')
    if (!content || (project && (title.length < 3 || !summary))) {
      setError(vi ? 'Vui lòng nhập đầy đủ nội dung bắt buộc.' : 'Fill in the required content.')
      return
    }

    setPending(true)
    setError('')
    try {
      const now = new Date().toISOString()
      const common = { content, status, updatedAt: now,
        publishedAt: get('publishedAt') ? new Date(get('publishedAt')).toISOString() : (status === 'PUBLISHED' ? entry?.publishedAt ?? now : null),
        tags: group('tags'),
      }
      const uploaded = await readDemoImage(data.get('image'), vi)
      const image = uploaded || (data.has('clearImage') ? '' : existingImage)
      if (project) {
        const links = Object.fromEntries(['demoUrl', 'githubUrl', 'sourceUrl'].map(key => [key, externalUrl(get(key))]))
        if (Object.keys(links).some(key => get(key) && !links[key])) {
          throw new Error(vi ? 'Liên kết phải bắt đầu bằng http:// hoặc https://.' : 'Links must use http:// or https://.')
        }
        onSave({
          ...common, ...links, title, summary,
          thumbnailUrl: image || null,
          featured: data.has('featured'),
          year: Number(get('year')),
          technologies: group('technologies'),
        })
      } else {
        const rest = entry?.images?.slice(1) ?? []
        const images = uploaded
          ? [{ id: createDemoId(), url: uploaded, altText: content.slice(0, 140), sortOrder: 0, createdAt: now }, ...rest]
          : image ? entry.images : rest
        onSave({ ...common, images, categories: group('categories') })
      }
      onClose()
    } catch (cause) {
      setError(writeError(cause, vi))
      setPending(false)
    }
  }

  return <AdminModal title={entry ? labels.edit : labels.create} onClose={onClose} pending={pending}>
    <form className="mt-4" onSubmit={submit}>
      <div className="grid gap-4 sm:grid-cols-2">
        {project && <>
          <Field label={vi ? 'Tiêu đề' : 'Title'} className="sm:col-span-2">
            <input className="field" name="title" required minLength={3} maxLength={150} defaultValue={entry?.title} />
          </Field>
          <Field label={vi ? 'Tóm tắt' : 'Summary'} className="sm:col-span-2">
            <textarea className="field" name="summary" rows={2} maxLength={500} required defaultValue={entry?.summary} />
          </Field>
        </>}
        <Field label={vi ? 'Nội dung' : 'Content'} className="sm:col-span-2">
          <textarea className="field" name="content" rows={5} required maxLength={10000} defaultValue={entry?.content} />
        </Field>
        <Field label={t('admin.table.status')}><StatusSelect name="status" defaultValue={entry?.status ?? 'DRAFT'} /></Field>
        <Field label={vi ? 'Ngày xuất bản' : 'Published at'}>
          <input className="field" type="datetime-local" name="publishedAt" defaultValue={dateInput(entry?.publishedAt)} />
        </Field>
        {project && <>
          <Field label={vi ? 'Năm' : 'Year'}><input type="number" className="field" name="year" min={2000} max={2100} required defaultValue={entry?.year ?? new Date().getFullYear()} /></Field>
          <label className="flex items-center gap-2 self-end py-3 text-sm font-semibold"><input type="checkbox" name="featured" defaultChecked={entry?.featured} />{vi ? 'Dự án nổi bật' : 'Featured project'}</label>
          <Field label={vi ? 'Liên kết bản dùng thử' : 'Demo URL'}><input className="field" name="demoUrl" type="url" defaultValue={entry?.demoUrl ?? ''} /></Field>
          <Field label={vi ? 'Liên kết GitHub' : 'GitHub URL'}><input className="field" name="githubUrl" type="url" defaultValue={entry?.githubUrl ?? ''} /></Field>
          <Field label={vi ? 'Liên kết mã nguồn' : 'Source URL'} className="sm:col-span-2"><input className="field" name="sourceUrl" type="url" defaultValue={entry?.sourceUrl ?? ''} /></Field>
        </>}
        <ImageUpload label={project ? (vi ? 'Ảnh đại diện dự án' : 'Project thumbnail') : (vi ? 'Ảnh khoảnh khắc' : 'Moment image')} fieldName="image" clearName="clearImage" hasImage={Boolean(existingImage)} />
        {choices.categories && <RelationChoices label={t('admin.momentCategories')} name="categories" options={choices.categories} value={entry?.categories} />}
        <RelationChoices label={t(project ? 'admin.table.tags' : 'admin.momentHashtags')} name="tags" options={choices.tags} value={entry?.tags} />
        {choices.technologies && <RelationChoices label={vi ? 'Công nghệ' : 'Technologies'} name="technologies" options={choices.technologies} value={entry?.technologies} />}
      </div>
      {error && <p role="alert" className="mt-4 text-sm text-red-500">{error}</p>}
      <FormActions pending={pending} onClose={onClose} />
    </form>
  </AdminModal>
}
