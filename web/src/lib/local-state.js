'use client'

import { useCallback, useSyncExternalStore } from 'react'

const cache = new Map()
const eventName = 'portfolio-storage'

export function readStored(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    if (raw === null) return fallback
    const cached = cache.get(key)
    if (cached?.raw === raw) return cached.value
    const value = JSON.parse(raw)
    cache.set(key, { raw, value })
    return value
  } catch {
    return fallback
  }
}

export function subscribeStorage(callback) {
  window.addEventListener('storage', callback)
  window.addEventListener(eventName, callback)
  return () => {
    window.removeEventListener('storage', callback)
    window.removeEventListener(eventName, callback)
  }
}

export function useLocalState(key, fallback, read = readStored) {
  const value = useSyncExternalStore(
    subscribeStorage,
    () => read(key, fallback),
    () => fallback,
  )
  const setValue = useCallback((next) => {
    const value = typeof next === 'function' ? next(read(key, fallback)) : next
    localStorage.setItem(key, JSON.stringify(value))
    window.dispatchEvent(new Event(eventName))
  }, [key, fallback, read])
  return [value, setValue]
}
