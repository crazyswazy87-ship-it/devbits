import { useEffect, useState } from 'react'
import { readCache, writeCache } from './cache'

export interface ComponentMetrics { saves: number; copies: number }
const pending = new Map<string, Promise<ComponentMetrics | null>>()
const TTL = 60_000

export function updateCachedComponentMetrics(slug: string, next: Partial<ComponentMetrics>) {\n  const key = `metrics:${slug}`\n  const current = readCache<ComponentMetrics>(key) ?? { saves: 0, copies: 0 }\n  writeCache(key, { ...current, ...next }, TTL)\n  window.dispatchEvent(new CustomEvent('devbits:metrics', { detail: { slug, metrics: { ...current, ...next } } }))\n}\n\nexport function useComponentMetrics(slug: string, fetchOnMount = true) {
  const key = `metrics:${slug}`
  const [metrics, setMetrics] = useState<ComponentMetrics>(() => readCache<ComponentMetrics>(key) ?? { saves: 0, copies: 0 })

  useEffect(() => {
    let active = true
    const cached = readCache<ComponentMetrics>(key)
    if (cached) setMetrics(cached)
    let request = pending.get(slug)
    if (!request) {
      request = fetch(`/api/component-save?slug=${encodeURIComponent(slug)}`)
        .then((response) => response.ok ? response.json() as Promise<ComponentMetrics> : null)
        .catch(() => null)
        .finally(() => pending.delete(slug))
      pending.set(slug, request)
    }
    request.then((data) => {
      if (!data || !active) return
      setMetrics(data)
      writeCache(key, data, TTL)
    })
    return () => { active = false; window.removeEventListener('devbits:metrics', onMetrics) }
  }, [slug, key, fetchOnMount])

  function updateMetrics(next: Partial<ComponentMetrics>) {
    setMetrics((current) => {
      const updated = { ...current, ...next }
      writeCache(key, updated, TTL)
      return updated
    })
  }
  return { metrics, updateMetrics }
}
