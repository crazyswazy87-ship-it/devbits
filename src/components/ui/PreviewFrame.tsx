import { createElement, Suspense, useEffect, useRef, useState, type ComponentType } from 'react'
import { cn } from '../../lib/utils'

interface PreviewFrameProps {
  preview: ComponentType<any>
  previewProps?: Record<string, unknown>
  background?: 'grid' | 'dot' | 'plain' | 'dark'
  fill?: boolean
  className?: string
  height?: string
  minHeight?: string
}
const backgrounds: Record<string, string> = {
  grid: 'bg-line-grid bg-canvas',
  dot: 'bg-dot-grid bg-canvas',
  plain: 'bg-canvas',
  dark: 'bg-[#08080c]',
}

export default function PreviewFrame({
  preview: Preview,
  previewProps = {},
  background = 'grid',
  fill = false,
  className,
  height = '22rem',
  minHeight,
}: PreviewFrameProps) {
  const PreviewComponent = Preview as ComponentType<any>
  const frameRef = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = frameRef.current
    if (!node) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '720px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={frameRef}
      className={cn(
        'relative flex w-full items-center justify-center overflow-hidden rounded-xl border border-hairline',
        backgrounds[background],
        className,
      )}
      style={{ height, minHeight: minHeight ?? height }}
      aria-busy={!visible}
    >
      {visible ? (
        <Suspense fallback={<div className="absolute inset-0 animate-pulse bg-white/[0.015]" />}>
          {fill ? (
            <div className="absolute inset-0 flex h-full w-full items-center justify-center [&>*]:h-full [&>*]:w-full">
              {createElement(PreviewComponent, previewProps as any)}
            </div>
          ) : (
            <div className="flex h-full w-full items-center justify-center p-4 [&>*]:max-h-full [&>*]:max-w-full">
              {createElement(PreviewComponent, previewProps as any)}
            </div>
          )}
        </Suspense>
      ) : (
        <div className="absolute inset-0 animate-pulse bg-white/[0.015]" />
      )}
    </div>
  )
}
