import { useEffect, useState } from 'react'
import { Bookmark, BookmarkCheck } from 'lucide-react'
import { readCache, writeCache } from '@/lib/cache'

export default function SaveButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const [count, setCount] = useState(() => readCache<number>(`saves:${slug}`) ?? 0)
  const [saved, setSaved] = useState(() => {
    try { return localStorage.getItem(`devbits:saved:${slug}`) === '1' } catch { return false }
  })
  const [busy, setBusy] = useState(false)
  useEffect(() => {
    if (compact) return
    let active = true
    fetch(`/api/component-save?slug=${encodeURIComponent(slug)}`)
      .then((response) => response.ok ? response.json() as Promise<{ saves: number }> : null)
      .then((data) => { if (active && typeof data?.saves === 'number') { setCount(data.saves); writeCache(`saves:${slug}`, data.saves) } })
      .catch(() => undefined)
    return () => { active = false }
  }, [slug, compact])
  async function toggleSave() {
    if (busy) return
    if (saved) {
      setSaved(false)
      try { localStorage.removeItem(`devbits:saved:${slug}`) } catch { /* ignore */ }
      return
    }
    setBusy(true); setSaved(true); setCount((value) => value + 1)
    try {
      localStorage.setItem(`devbits:saved:${slug}`, '1')
      const response = await fetch('/api/component-save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug }) })
      if (!response.ok) throw new Error('Metrics endpoint unavailable.')
      const data = await response.json() as { saves: number }
      setCount(data.saves); writeCache(`saves:${slug}`, data.saves)
    } catch {
      setCount((value) => Math.max(0, value - 1)); setSaved(false)
      try { localStorage.removeItem(`devbits:saved:${slug}`) } catch { /* ignore */ }
    } finally { setBusy(false) }
  }
  return <button type="button" onClick={toggleSave} disabled={busy} aria-pressed={saved} aria-label={saved ? `Unsave component. ${count} saves` : `Save component. ${count} saves`} title={saved ? 'Remove from saved components' : 'Save component'} className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-hairline px-3 text-xs font-medium text-ink-dim transition-colors hover:border-white/20 hover:text-ink disabled:opacity-60 ${compact ? 'px-2.5' : ''}`}>
    {saved ? <BookmarkCheck size={14} className="text-flux" /> : <Bookmark size={14} />}<span>{count.toLocaleString()}</span>{!compact && <span>{count === 1 ? 'save' : 'saves'}</span>}
  </button>
}
