'use client'

import { useState } from 'react'
import { createDemoId, searchMatches, slugify, useCollection } from '@/lib/mock-state'
import { writeError } from '@/lib/demo-image'
import { usePreferences } from '@/lib/preferences'
import { Field } from '../public-primitives'
import {
  AdminHeading, AdminModal, AdminTable, EditActions, FilterBar, FormActions, RemoveDialog,
} from './admin-primitives'

function TaxonomyEditor({ entry, title, save, onClose }) {
  const { locale } = usePreferences()
  const vi = locale === 'vi'
  const [error, setError] = useState('')

  function submit(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const name = data.get('name').trim()
    const slug = slugify(data.get('slug').trim() || name)
    if (!name || !slug) {
      setError(vi ? 'Nhập tên và đường dẫn hợp lệ.' : 'Enter a valid name and slug.')
      return
    }
    try {
      save({ name, slug })
      onClose()
    } catch (cause) {
      setError(writeError(cause, vi))
    }
  }

  return <AdminModal title={title} onClose={onClose} narrow>
    <form onSubmit={submit} className="mt-4 space-y-4">
      <Field label={vi ? 'Tên' : 'Name'}><input name="name" className="field" autoComplete="off" required maxLength={75} defaultValue={entry?.name} /></Field>
      <Field label={vi ? 'Slug (tùy chọn)' : 'Slug (optional)'}><input name="slug" className="field" autoComplete="off" maxLength={75} defaultValue={entry?.slug} /></Field>
      {error && <p role="alert" className="text-sm text-red-500">{error}</p>}
      <FormActions onClose={onClose} />
    </form>
  </AdminModal>
}

export function TaxonomyManager({ kind, initial, momentSeed }) {
  const { locale, t } = usePreferences()
  const vi = locale === 'vi'
  const tags = kind === 'tags'
  const title = t(tags ? 'admin.momentHashtags' : 'admin.momentCategories')
  const [items, setItems] = useCollection(tags ? 'moment-tags' : 'moment-categories', initial)
  const [moments] = useCollection('moments', momentSeed)
  const [editor, setEditor] = useState(null)
  const [removing, setRemoving] = useState(null)
  const [keyword, setKeyword] = useState('')
  const [page, setPage] = useState(1)
  const entries = items.filter(item => searchMatches(keyword, item.name, item.slug))
  const count = id => moments.filter(moment => moment[kind]?.some(item => item.id === id)).length

  function save(values) {
    const now = new Date().toISOString()
    setItems(current => {
      if (current.some(item => item.slug === values.slug && item.id !== editor.entry?.id)) {
        throw new Error(vi ? 'Slug này đã được sử dụng.' : 'This slug is already in use.')
      }
      if (editor.entry) return current.map(item => item.id === editor.entry.id ? { ...item, ...values, updatedAt: now } : item)
      return [{ ...values, id: createDemoId(), createdAt: now, updatedAt: now }, ...current]
    })
    if (!editor.entry) setPage(1)
  }

  function remove() {
    if (count(removing.id)) {
      throw new Error(vi ? 'Hãy gỡ mục này khỏi các khoảnh khắc đang dùng trước khi xóa.' : 'Remove this item from its assigned moments before deleting it.')
    }
    try {
      setItems(current => current.filter(item => item.id !== removing.id))
    } catch (cause) {
      throw new Error(writeError(cause, vi))
    }
  }

  function row(item) {
    return <>
      <th scope="row" className="max-w-52 px-4 py-4 font-medium break-words">{item.name}</th>
      <td className="max-w-52 px-4 py-4 font-mono break-words text-[var(--soft)]">{item.slug}</td>
      <td className="px-4 py-4">{count(item.id)}</td>
      <td className="px-4 py-4"><EditActions name={item.name} onEdit={() => setEditor({ entry: item })} onRemove={() => setRemoving(item)} /></td>
    </>
  }

  return <>
    <AdminHeading title={title} action={vi ? (tags ? 'Thêm thẻ' : 'Thêm danh mục') : (tags ? 'New hashtag' : 'New category')} onAction={() => setEditor({ entry: null })} />
    <FilterBar placeholder={t('common.search')} keyword={keyword} setKeyword={value => { setKeyword(value); setPage(1) }} />
    <AdminTable entries={entries} columns={[vi ? 'Tên' : 'Name', 'Slug', t('admin.moments'), t('admin.table.actions')]}
      row={row} empty={vi ? 'Chưa có mục nào' : 'No items found'} page={page} setPage={setPage} />
    {editor && <TaxonomyEditor entry={editor.entry} title={editor.entry ? (vi ? 'Chỉnh sửa' : 'Edit') : (vi ? 'Thêm mục mới' : 'New item')}
      save={save} onClose={() => setEditor(null)} />}
    {removing && <RemoveDialog label={removing.name} onClose={() => setRemoving(null)} onRemove={remove} />}
  </>
}
