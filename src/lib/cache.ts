const PREFIX = 'devbits:cache:'
interface CacheEntry<T> { value: T; expiresAt: number }
export function readCache<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(PREFIX + key)
    if (!raw) return null
    const entry = JSON.parse(raw) as CacheEntry<T>
    if (Date.now() > entry.expiresAt) { localStorage.removeItem(PREFIX + key); return null }
    return entry.value
  } catch { return null }
}
export function writeCache<T>(key: string, value: T, ttlMs = 300000) {
  try { localStorage.setItem(PREFIX + key, JSON.stringify({ value, expiresAt: Date.now() + ttlMs } satisfies CacheEntry<T>)) } catch { /* storage may be disabled or full */ }
}
