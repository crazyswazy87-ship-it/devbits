import { useState } from 'react'
import { Bookmark, BookmarkCheck } from 'lucide-react'
import { useComponentMetrics } from '@/lib/componentMetrics'

export default function SaveButton({ slug, compact = false }: { slug: string; compact?: boolean }) {
  const { metrics, updateMetrics } = useComponentMetrics(slug, !compact)
  const [saved, setSaved] = useState(() => {
    try { return localStorage.getItem(`devbits:saved:${slug}`) === '1' } catch { return false }
  })
  const [busy, setBusy] = useState(false)

  async function toggleSave() {
    if (busy) return
    if (saved) {
      setSaved(false)
      try { localStorage.removeItem(`devbits:saved:${slug}`) } catch { /* storage may be unavailable */ }
      return
    }
    setBusy(true)
    setSaved(true)
    updateMetrics({ saves: metrics.saves + 1 })
    try {
      localStorage.setItem(`devbits:saved:${slug}`, '1')
      const response = await fetch('/api/component-save', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ slug }) })
      if (!response.ok) throw new Error('Metrics endpoint unavailable.')
      const data = await response.json() as { saves: number }
      updateMetrics({ saves: data.saves })
    } catch {
      setSaved(false)
      updateMetrics({ saves: Math.max(0, metrics.saves) })
      try { localStorage.removeItem(`devbits:saved:${slug}`) } catch { /* ignore */ }
    } finally { setBusy(false) }
  }

  return <button type="button" onClick={toggleSave} disabled={busy} aria-pressed={saved} aria-label={saved ? `Unsave component. ${metrics.saves} saves` : `Save component. ${metrics.saves} saves`} title={saved ? 'Remove from saved components' : 'Save component'} className={`inline-flex min-h-9 items-center justify-center gap-1.5 rounded-lg border border-hairline px-3 text-xs font-medium text-ink-dim transition-colors hover:border-white/20 hover:text-ink disabled:opacity-60 ${compact ? 'px-2.5' : ''}`}>
    {saved ? <BookmarkCheck size={14} className="text-flux" /> : <Bookmark size={14} />}<span>{metrics.saves.toLocaleString()}</span>{!compact && <span>{metrics.saves === 1 ? 'save' : 'saves'}</span>}
  </button>
}
