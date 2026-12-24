import { Suspense, useEffect, useRef, useState, type ElementType } from 'react'
import { cn } from '../../lib/utils'

interface PreviewFrameProps { preview: ElementType<any>; background?: 'grid' | 'dot' | 'plain' | 'dark'; fill?: boolean; className?: string; minHeight?: string }
const backgrounds: Record<string, string> = { grid: 'bg-line-grid bg-canvas', dot: 'bg-dot-grid bg-canvas', plain: 'bg-canvas', dark: 'bg-[#08080c]' }

export default function PreviewFrame({ preview: Preview, background = 'grid', fill = false, className, minHeight = '13rem' }: PreviewFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = frameRef.current
    if (!node) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { rootMargin: '220px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return (
    <div ref={frameRef} className={cn('relative flex items-center justify-center overflow-hidden rounded-xl border border-hairline', backgrounds[background], className)} style={{ minHeight }} aria-busy={!visible}>
      {visible ? <Suspense fallback={<div className="absolute inset-0 animate-pulse bg-white/[0.015]" />}>{fill ? <div className="absolute inset-0"><Preview /></div> : <Preview />}</Suspense> : <div className="absolute inset-0 animate-pulse bg-white/[0.015]" />}
    </div>
  )
}
