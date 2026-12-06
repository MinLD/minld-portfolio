'use client'

import { useState } from 'react'
import { usePreferences } from '@/lib/preferences'
import { createDemoId, searchMatches, slugify, useCollection } from '@/lib/mock-state'
import { writeError } from '@/lib/demo-image'
import { ContentEditor } from './content-editor'
import {
  AdminHeading, AdminTable, EditActions, FilterBar, RemoveDialog, StatusBadge,
} from './admin-primitives'

const reservedProjectSlugs = ['preview']
const techTypes = ['LANGUAGE', 'FRAMEWORK', 'LIBRARY', 'DATABASE', 'TOOL', 'OTHER']

function QuickAdd({ label, choices, update, technology }) {
  const { locale } = usePreferences()
  const vi = locale === 'vi'
  const [feedback, setFeedback] = useState(null)

  function add(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const slug = slugify(name)
    if (!slug || choices.some(item => item.slug === slug)) {
      setFeedback({ ok: false, text: vi ? 'Tên không hợp lệ hoặc đã tồn tại.' : 'Enter a unique, valid name.' })
      return
    }
    try {
      const item = { name, slug, id: createDemoId() }
      if (technology) item.type = data.get('type')
      update(current => [...current, item])
      event.currentTarget.reset()
      setFeedback({ ok: true, text: vi ? 'Đã thêm.' : 'Added.' })
    } catch (error) {
      setFeedback({ ok: false, text: writeError(error, vi) })
    }
  }

  return <form className="panel p-3" onSubmit={add}>
    <label className="mb-2 block text-sm font-semibold">
      {label}
      <input name="name" className="field mt-2" required maxLength={75} />
    </label>
    <div className="flex gap-2">
      {technology && <select name="type" className="field" aria-label={vi ? 'Loại công nghệ' : 'Technology type'}>
        {techTypes.map(value => <option key={value}>{value}</option>)}
      </select>}
      <button className="button" type="submit">{vi ? 'Thêm' : 'Add'}</button>
    </div>
    {feedback && <p role={feedback.ok ? 'status' : 'alert'} className={`mt-2 text-sm ${feedback.ok ? 'text-[var(--soft)]' : 'text-red-500'}`}>{feedback.text}</p>}
  </form>
}

export function ContentManager({ type, initial, sourceTags, sourceRelated }) {
  const project = type === 'projects'
  const { t, locale } = usePreferences()
  const vi = locale === 'vi'
  const [items, setItems] = useCollection(type, initial)
  const [tags, setTags] = useCollection(project ? 'project-tags' : 'moment-tags', sourceTags)
  const [related, setRelated] = useCollection(project ? 'technologies' : 'moment-categories', sourceRelated)
  const [keyword, setKeyword] = useState('')
  const [status, setStatus] = useState('')
  const [page, setPage] = useState(1)
  const [editor, setEditor] = useState(null)
  const [removing, setRemoving] = useState(null)

  const labels = {
    title: t(project ? 'admin.projects' : 'admin.momentsManager'),
    create: t(project ? 'admin.newProject' : 'admin.newMoment'),
    edit: project ? (vi ? 'Sửa dự án' : 'Edit project') : (vi ? 'Sửa khoảnh khắc' : 'Edit moment'),
    search: t(project ? 'admin.searchProjects' : 'admin.searchMoments'),
    empty: t(project ? 'admin.table.noProjects' : 'admin.table.noMoments'),
    firstColumn: t(project ? 'admin.table.project' : 'admin.table.moment'),
    tags: t(project ? 'admin.table.tags' : 'admin.momentHashtags'),
    related: project ? (vi ? 'Công nghệ' : 'Technologies') : t('admin.momentCategories'),
  }
  const choices = project ? { tags, technologies: related } : { tags, categories: related }
  const getName = item => project ? item.title : item.content
  const filtered = items.filter(item => (!status || item.status === status) &&
    searchMatches(keyword, getName(item), item.summary, item.slug, ...(item.tags ?? []).map(tag => tag.name)))
  const nameFor = (entry, current) => current.find(item => item.id === entry.id)?.name ?? entry.name

  function save(values) {
    const id = editor.entry?.id ?? createDemoId()
    const createdAt = new Date().toISOString()
    setItems(current => {
      if (editor.entry) return current.map(item => item.id === id ? { ...item, ...values } : item)
      if (!project) return [{ ...values, id, createdAt }, ...current]
      const candidate = slugify(values.title) || 'project'
      const taken = new Set([...initial.map(item => item.slug), ...current.map(item => item.slug), ...reservedProjectSlugs])
      let slug = candidate
      let suffix = 2
      while (taken.has(slug)) slug = `${candidate}-${suffix++}`
      return [{ ...values, id, slug, createdAt }, ...current]
    })
    if (!editor.entry) setPage(1)
  }

  function remove() {
    try {
      setItems(current => current.filter(item => item.id !== removing.id))
    } catch (error) {
      throw new Error(writeError(error, vi))
    }
  }

  function row(item) {
    const relations = project ? item.technologies : item.categories
    return <>
      <th scope="row" className="max-w-72 px-4 py-4 font-medium">
        <span className="line-clamp-3">{getName(item)}</span>
        {project && <span className="mt-1 block text-xs font-normal text-[var(--muted)]">{item.slug}</span>}
      </th>
      <td className="px-4 py-4"><StatusBadge status={item.status} /></td>
      <td className="max-w-48 px-4 py-4 text-[var(--soft)]">{item.tags?.map(tag => nameFor(tag, tags)).join(', ') || '—'}</td>
      <td className="max-w-52 px-4 py-4 text-[var(--soft)]">{relations?.map(entry => nameFor(entry, related)).join(', ') || '—'}</td>
      <td className="px-4 py-4">
        <EditActions name={getName(item).slice(0, 90)} onEdit={() => setEditor({ entry: item })} onRemove={() => setRemoving(item)} />
      </td>
    </>
  }

  return <>
    <AdminHeading title={labels.title} action={labels.create} onAction={() => setEditor({ entry: null })} />
    <FilterBar placeholder={labels.search} keyword={keyword} setKeyword={value => { setKeyword(value); setPage(1) }}
      status={status} setStatus={value => { setStatus(value); setPage(1) }} />
    <AdminTable entries={filtered} columns={[labels.firstColumn, t('admin.table.status'), labels.tags, labels.related, t('admin.table.actions')]}
      row={row} empty={labels.empty} page={page} setPage={setPage} />
    {project && <details className="mt-5">
      <summary className="cursor-pointer text-sm font-semibold">{vi ? 'Thêm thẻ hoặc công nghệ' : 'Add tags or technologies'}</summary>
      <div className="mt-3 grid max-w-2xl gap-3 sm:grid-cols-2">
        <QuickAdd label={vi ? 'Tên thẻ' : 'Tag name'} choices={tags} update={setTags} />
        <QuickAdd label={vi ? 'Tên công nghệ' : 'Technology name'} choices={related} update={setRelated} technology />
      </div>
    </details>}
    {editor && <ContentEditor entry={editor.entry} type={type} choices={choices} labels={labels} onClose={() => setEditor(null)} onSave={save} />}
    {removing && <RemoveDialog label={getName(removing)} onClose={() => setRemoving(null)} onRemove={remove} />}
  </>
}
