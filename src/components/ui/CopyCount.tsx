import { useEffect, useState } from 'react'
import { Copy } from 'lucide-react'
import { readCache, writeCache } from '@/lib/cache'

export default function CopyCount({ slug }: { slug: string }) {
  const [count, setCount] = useState(() => readCache<number>(`copies:${slug}`) ?? 0)
  useEffect(() => {
    let active = true
    fetch(`/api/component-save?slug=${encodeURIComponent(slug)}`)
      .then((response) => response.ok ? response.json() as Promise<{ copies?: number }> : null)
      .then((data) => {
        if (active && typeof data?.copies === 'number') {
          setCount(data.copies)
          writeCache(`copies:${slug}`, data.copies)
        }
      })
      .catch(() => undefined)
    return () => { active = false }
  }, [slug])
  return <span className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-hairline px-3 text-xs text-ink-dim" title="Total successful copies"><Copy size={14} /><span>{count.toLocaleString()}</span><span>{count === 1 ? 'copy' : 'copies'}</span></span>
}
