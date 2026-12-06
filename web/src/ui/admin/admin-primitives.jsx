'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Pencil, Plus, Trash2, X } from 'lucide-react'
import { usePreferences } from '@/lib/preferences'
import { Field } from '../public-primitives'

export const statuses = ['DRAFT', 'PUBLISHED', 'ARCHIVED']

export function AdminHeading({ title, description, action, onAction }) {
  return <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">{title}</h1>
      {description && <p className="mt-2 text-sm text-[var(--soft)]">{description}</p>}
    </div>
    {action && <button type="button" className="button-primary" onClick={onAction}><Plus size={17} />{action}</button>}
  </div>
}

export function StatusSelect({ className = '', withAll = false, ...props }) {
  const { t } = usePreferences()
  return <select className={`field ${className}`} {...props}>
    {withAll && <option value="">{t('admin.allStatus')}</option>}
    {statuses.map(value => <option value={value} key={value}>{t(`admin.status.${value}`)}</option>)}
  </select>
}

export function StatusBadge({ status }) {
  const { t } = usePreferences()
  const tone = { PUBLISHED: 'border-emerald-600/50', DRAFT: 'border-amber-500/50', ARCHIVED: 'border-[var(--border)]' }
  return <span className={`pill border whitespace-nowrap ${tone[status] ?? ''}`}>{t(`admin.status.${status}`)}</span>
}

export function AdminModal({ title, onClose, children, narrow = false, pending = false }) {
  const dialog = useRef(null)
  const headingId = useId()
  const { locale } = usePreferences()

  useEffect(() => {
    const node = dialog.current
    node.showModal()
    return () => node.close()
  }, [])

  return <dialog ref={dialog} aria-labelledby={headingId} onCancel={event => { event.preventDefault(); if (!pending) onClose() }}
    className={`panel m-auto max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto p-5 text-[var(--fg)] sm:p-6 ${narrow ? 'max-w-md' : 'max-w-2xl'}`}>
    <div className="flex items-center justify-between gap-4">
      <h2 id={headingId} className="text-lg font-semibold">{title}</h2>
      <button type="button" className="icon-button disabled:opacity-50" aria-label={locale === 'vi' ? 'Đóng' : 'Close'} disabled={pending} onClick={onClose}>
        <X size={20} aria-hidden="true" />
      </button>
    </div>
    {children}
  </dialog>
}

export function RemoveDialog({ label, onClose, onRemove }) {
  const { t, locale } = usePreferences()
  const [error, setError] = useState('')
  const vi = locale === 'vi'
  function remove() {
    try {
      onRemove()
      onClose()
    } catch (cause) {
      setError(cause.message || (vi ? 'Không thể xóa mục này.' : 'Could not delete this item.'))
    }
  }

  return <AdminModal title={vi ? 'Xác nhận xóa' : 'Confirm deletion'} onClose={onClose} narrow>
    <p className="mt-4 break-words text-sm text-[var(--soft)]">{vi ? 'Xóa mục này?' : 'Delete this item?'} <strong className="text-[var(--fg)]">{label}</strong></p>
    {error && <p role="alert" className="mt-4 text-sm text-red-500">{error}</p>}
    <div className="mt-5 flex justify-end gap-2">
      <button type="button" className="button" onClick={onClose}>{vi ? 'Hủy' : 'Cancel'}</button>
      <button type="button" className="button border-red-700 text-[var(--fg)]" onClick={remove}>{t('admin.table.delete')}</button>
    </div>
  </AdminModal>
}

export function EditActions({ name, onEdit, onRemove }) {
  const { t } = usePreferences()
  return <div className="flex gap-1">
    <button type="button" className="icon-button" title={t('admin.table.edit')} aria-label={`${t('admin.table.edit')} ${name}`} onClick={onEdit}><Pencil size={17} /></button>
    <button type="button" className="icon-button" title={t('admin.table.delete')} aria-label={`${t('admin.table.delete')} ${name}`} onClick={onRemove}><Trash2 size={17} /></button>
  </div>
}

const pageSize = 10

export function AdminTable({ entries, columns, row, empty, page, setPage }) {
  const { t, locale } = usePreferences()
  const totalPages = Math.max(1, Math.ceil(entries.length / pageSize))
  const current = Math.min(page, totalPages)
  const visibleEntries = entries.slice((current - 1) * pageSize, current * pageSize)
  return <div className="panel overflow-hidden">
    <div className="overflow-x-auto focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[var(--focus)]" tabIndex={0}
      role="region" aria-label={locale === 'vi' ? 'Bảng nội dung' : 'Content table'}>
      <table className="w-full min-w-[540px] text-left text-sm">
        <thead className="bg-[var(--surface)]">
          <tr>{columns.map(column => <th key={column} scope="col" className="px-4 py-3 font-semibold">{column}</th>)}</tr>
        </thead>
        <tbody className="divide-y divide-[var(--border)]">
          {visibleEntries.length ? visibleEntries.map(entry => <tr key={entry.id}>{row(entry)}</tr>) : (
            <tr><td colSpan={columns.length} className="px-4 py-9 text-center text-[var(--muted)]">{empty}</td></tr>
          )}
        </tbody>
      </table>
    </div>
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] px-4 py-2">
      <span className="text-sm text-[var(--muted)]">{entries.length} {locale === 'vi' ? 'mục' : 'items'}</span>
      <div className="flex items-center gap-2 text-sm">
        <button type="button" className="button px-2" disabled={current === 1} onClick={() => setPage(current - 1)} aria-label={t('admin.pagination.previous')}><ChevronLeft size={17} /></button>
        <span>{t('admin.pagination.page')} {current} / {totalPages}</span>
        <button type="button" className="button px-2" disabled={current >= totalPages} onClick={() => setPage(current + 1)} aria-label={t('admin.pagination.next')}><ChevronRight size={17} /></button>
      </div>
    </div>
  </div>
}

export function RelationChoices({ label, name, options, value }) {
  const { locale } = usePreferences()
  const ids = new Set(value?.map(item => item.id))
  return <fieldset className="sm:col-span-2">
    <legend className="mb-2 text-sm font-semibold">{label}</legend>
    {options.length ? <div className="flex max-h-42 flex-wrap gap-2 overflow-auto p-1">
      {options.map(option => <label key={option.id} className="flex cursor-pointer items-center gap-2 rounded-md border border-[var(--border)] px-2 py-1.5 text-sm text-[var(--soft)] has-checked:bg-[var(--surface)] has-checked:text-[var(--fg)]">
        <input type="checkbox" name={name} value={option.id} defaultChecked={ids.has(option.id)} />{option.name}
      </label>)}
    </div> : <p className="text-sm text-[var(--muted)]">{locale === 'vi' ? 'Chưa có lựa chọn' : 'No options yet'}</p>}
  </fieldset>
}

export function FormActions({ pending = false, onClose }) {
  const { locale } = usePreferences()
  const vi = locale === 'vi'
  return <div className="mt-5 flex justify-end gap-2">
    <button type="button" className="button" disabled={pending} onClick={onClose}>{vi ? 'Hủy' : 'Cancel'}</button>
    <button type="submit" className="button-primary" disabled={pending}>{vi ? 'Lưu' : 'Save'}</button>
  </div>
}

export function FilterBar({ placeholder, keyword, setKeyword, status, setStatus }) {
  const { locale, t } = usePreferences()
  return <div className="mb-4 grid max-w-2xl gap-3 sm:grid-cols-2">
    <input type="search" className="field" value={keyword} onChange={event => setKeyword(event.target.value)} placeholder={placeholder} aria-label={placeholder} />
    {setStatus && <StatusSelect value={status} onChange={event => setStatus(event.target.value)} withAll aria-label={locale === 'vi' ? 'Trạng thái' : 'Status'} />}
    {setStatus && <span className="sr-only">{t('admin.allStatus')}</span>}
  </div>
}

export function ImageUpload({ label, fieldName, clearName, hasImage }) {
  const { locale } = usePreferences()
  return <div className="space-y-2 sm:col-span-2">
    <Field label={label}>
      <input name={fieldName} type="file" accept="image/jpeg,image/png,image/webp" className="field h-auto py-2 text-sm" />
    </Field>
    {hasImage && <label className="flex items-center gap-2 text-sm text-[var(--soft)]">
      <input type="checkbox" name={clearName} />{locale === 'vi' ? 'Xóa ảnh hiện tại' : 'Remove current image'}
    </label>}
  </div>
}
