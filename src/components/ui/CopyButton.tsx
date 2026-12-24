import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Check, Copy } from 'lucide-react'
import { cn } from '@/lib/utils'\nimport { readCache, writeCache } from '@/lib/cache'\nimport { updateCachedComponentMetrics } from '@/lib/componentMetrics'
interface Props { value: string; label?: string; className?: string; slug?: string }
export default function CopyButton({ value, label = 'Copy', className, slug }: Props) {
  const [copied, setCopied] = useState(false)
  const [failed, setFailed] = useState(false)
  const timer = useRef<number | null>(null)
  useEffect(() => () => { if (timer.current !== null) window.clearTimeout(timer.current) }, [])
  async function handleCopy() {
    setFailed(false)
    try {
      if (navigator.clipboard?.writeText) await navigator.clipboard.writeText(value)
      else {
        const field = document.createElement('textarea')
        field.value = value; field.setAttribute('readonly', '')
        field.style.position = 'fixed'; field.style.opacity = '0'
        document.body.appendChild(field); field.select()
        const success = document.execCommand('copy'); field.remove()
        if (!success) throw new Error('Clipboard copy failed.')
      }
      setCopied(true)
      if (slug) {
        void fetch('/api/component-copy', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ slug }),
          keepalive: true,
        }).then(async (response) => {\n          if (!response.ok) return\n          const data = await response.json() as { copies?: number }\n          if (typeof data.copies === 'number') updateCachedComponentMetrics(slug, { copies: data.copies })\n        }).catch(() => undefined)
      }
      if (timer.current !== null) window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 1600)
    } catch { setCopied(false); setFailed(true) }
  }
  return <button type="button" onClick={handleCopy} className={cn('relative inline-flex items-center gap-1.5 rounded-md border border-hairline bg-surface-2 px-3 py-1.5 text-xs font-medium text-ink-dim transition-colors hover:border-white/20 hover:text-ink', className)}>
    <span className="sr-only" role="status" aria-live="polite">{failed ? 'Copy failed. Select and copy the code manually.' : copied ? 'Copied to clipboard.' : ''}</span>
    <AnimatePresence mode="wait" initial={false}>
      {copied ? <motion.span key="check" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.15 }} className="flex items-center gap-1.5 text-flux"><Check size={13} />Copied</motion.span>
        : <motion.span key="copy" initial={{ opacity: 0, scale: 0.6 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.6 }} transition={{ duration: 0.15 }} className="flex items-center gap-1.5"><Copy size={13} />{failed ? 'Try again' : label}</motion.span>}
    </AnimatePresence>
  </button>
}
