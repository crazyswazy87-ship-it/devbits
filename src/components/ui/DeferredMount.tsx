import { useEffect, useRef, useState, type ReactNode } from 'react'
export default function DeferredMount({ children, className, minHeight = '1px' }: { children: ReactNode; className?: string; minHeight?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!('IntersectionObserver' in window)) { setVisible(true); return }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setVisible(true); observer.disconnect() }
    }, { rootMargin: '240px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={className} style={{ minHeight }}>{visible ? children : null}</div>
}
