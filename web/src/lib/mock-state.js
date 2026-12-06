'use client'

import { readStored, useLocalState } from './local-state'

function migrateCollection(legacyKey, newSeedIds, readLegacy = readStored) {
  const snapshots = new WeakMap()
  return (key, initial) => {
    const saved = readStored(key, null)
    if (Array.isArray(saved)) return saved

    const legacy = readLegacy(legacyKey, initial)
    if (!Array.isArray(legacy) || legacy === initial) return initial
    if (!snapshots.has(legacy)) {
      const additions = initial.filter(seed => newSeedIds.includes(seed.id) &&
        !legacy.some(item => item.id === seed.id || item.slug === seed.slug))
      snapshots.set(legacy, additions.length > 0 ? [...legacy, ...additions] : legacy)
    }
    return snapshots.get(legacy)
  }
}

// Apply each batch of new seeds without restoring items removed from a newer collection.
const collectionMigrations = new Map([
  ['projects', migrateCollection('minld-demo-projects-v2', ['proj-5'],
    migrateCollection('minld-demo-projects', ['proj-4']))],
  ['technologies', migrateCollection('minld-demo-technologies-v2', [
    'tech-44', 'tech-45', 'tech-46', 'tech-47', 'tech-48', 'tech-49',
  ], migrateCollection('minld-demo-technologies', [
    'tech-37', 'tech-38', 'tech-39', 'tech-40', 'tech-41', 'tech-42', 'tech-43',
  ]))],
])

export function useCollection(name, initial) {
  const migrate = collectionMigrations.get(name)
  const key = `minld-demo-${name}`
  return useLocalState(migrate ? `${key}-v3` : key, initial, migrate)
}

export function searchMatches(keyword, ...fields) {
  const query = keyword.trim().toLocaleLowerCase()
  return fields.some((field) => String(field ?? '').toLocaleLowerCase().includes(query))
}

export function slugify(value) {
  return value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}

export function externalUrl(value) {
  try {
    const url = new URL(value)
    return ['https:', 'http:'].includes(url.protocol) ? url.href : ''
  } catch {
    return ''
  }
}

export function createDemoId() {
  return Array.from(crypto.getRandomValues(new Uint32Array(4)), value => value.toString(16).padStart(8, '0')).join('')
}
