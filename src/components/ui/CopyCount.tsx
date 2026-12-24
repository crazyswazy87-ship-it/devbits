import { Copy } from 'lucide-react'
import { useComponentMetrics } from '@/lib/componentMetrics'

export default function CopyCount({ slug }: { slug: string }) {
  const { metrics } = useComponentMetrics(slug)
  return <span className="inline-flex min-h-9 items-center gap-1.5 rounded-lg border border-hairline px-3 text-xs text-ink-dim" title="Total successful copies"><Copy size={14} /><span>{metrics.copies.toLocaleString()}</span><span>{metrics.copies === 1 ? 'copy' : 'copies'}</span></span>
}
