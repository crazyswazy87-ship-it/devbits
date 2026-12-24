import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft } from 'lucide-react'
import Breadcrumbs from '@/components/ui/Breadcrumbs'
import PreviewFrame from '@/components/ui/PreviewFrame'
import CodeBlock from '@/components/ui/CodeBlock'
import CopyButton from '@/components/ui/CopyButton'
import Badge from '@/components/ui/Badge'
import ComponentCard from '@/components/ui/ComponentCard'
import SaveButton from '@/components/ui/SaveButton'\nimport CopyCount from '@/components/ui/CopyCount'
import { loadComponentSource } from '@/lib/componentSource'
import { getComponentBySlug, components } from '@/data/components'

function defaultValue(type: string, value?: string): string | number | boolean {
  const raw = value?.trim() ?? ''
  if (type === 'boolean') return raw === 'true'
  if (type === 'number') {
    const parsed = Number(raw)
    return Number.isFinite(parsed) ? parsed : 0
  }
  if (raw === 'true') return true
  if (raw === 'false') return false
  if ((raw.startsWith("'") && raw.endsWith("'")) || (raw.startsWith('"') && raw.endsWith('"'))) return raw.slice(1, -1)
  return raw
}

function isEditableProp(prop: { name: string; type: string }) {
  const name = prop.name.toLowerCase()
  if (/^(children|className|style|items|data|slides|images|children|render|renderer|on[A-Z]|on[a-z])/.test(prop.name)) return false
  if (/(callback|function|reactnode|element|node\[\]|\[\])/.test(prop.type.toLowerCase())) return false
  if (['string', 'number', 'boolean'].includes(prop.type)) return true
  return /^(?:'[^']+'\s*\|\s*)*'[^']+'$/.test(prop.type.trim())
}

function toJsxValue(value: string | number | boolean) {
  if (typeof value === 'string') return JSON.stringify(value)
  return String(value)
}

export default function ComponentDetail() {
  const { slug } = useParams()
  const entry = slug ? getComponentBySlug(slug) : undefined
  const [loadedSource, setLoadedSource] = useState<{ slug: string; source: string; css: string | null } | null>(null)
  const [sourceError, setSourceError] = useState('')
  const [propValues, setPropValues] = useState<Record<string, string | number | boolean>>({})
  const source = loadedSource?.slug === entry?.slug ? loadedSource.source : ''
  const cssSource = loadedSource?.slug === entry?.slug ? loadedSource.css : null

  const editableProps = useMemo(() => entry?.props.filter(isEditableProp) ?? [], [entry])
  useEffect(() => {
    window.scrollTo({ top: 0 })
    if (!entry) return
    const initial: Record<string, string | number | boolean> = {}
    for (const prop of entry.props) {
      if (isEditableProp(prop)) initial[prop.name] = defaultValue(prop.type, prop.default)
    }
    setPropValues(initial)
  }, [slug, entry])

  useEffect(() => {
    let active = true
    setSourceError('')
    if (entry?.sourcePath) {
      loadComponentSource(entry.sourcePath).then((loaded) => {
        if (active) setLoadedSource({ slug: entry.slug, ...loaded })
      }).catch(() => {
        if (active) setSourceError('Live source could not be loaded; the documented example is shown below.')
      })
    }
    return () => { active = false }
  }, [entry?.slug, entry?.sourcePath])

  if (!entry) return <Navigate to="/components" replace />

  const related = components.filter((c) => c.category === entry.category && c.slug !== entry.slug).slice(0, 3)
  const configuredProps = Object.fromEntries(Object.entries(propValues).filter(([, value]) => value !== '' && value !== undefined))
  const propLines = Object.entries(configuredProps).map(([name, value]) => `  ${name}={${toJsxValue(value)}}`)
  const exampleCode = `import ${entry.name} from './${entry.sourcePath?.replace(/\.tsx$/, '') ?? entry.name}'\n\nexport default function Example() {\n  return (\n    <div className="relative flex min-h-64 w-full items-center justify-center">\n      <${entry.name}${propLines.length ? `\n${propLines.join('\n')}\n` : ''}      />\n    </div>\n  )\n}\n`

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 sm:py-12">
      <div className="mb-6 flex items-center justify-between">
        <Breadcrumbs items={[{ label: 'Components', to: '/components' }, { label: entry.category, to: `/components?category=${entry.category}` }, { label: entry.name }]} />
        <Link to="/components" className="hidden items-center gap-1.5 text-sm text-ink-faint transition-colors hover:text-ink sm:flex"><ArrowLeft size={14} />Back</Link>
      </div>

      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}>
        <div className="flex items-center gap-2.5">
          <h1 className="font-display text-3xl font-medium text-ink sm:text-4xl">{entry.name}</h1>
          {entry.new && <Badge tone="flux">New</Badge>}
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-2"><SaveButton slug={entry.slug} /><CopyCount slug={entry.slug} /></div>
        <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ink-dim">{entry.description}</p>

        <div className="mt-8 grid grid-cols-1 gap-8 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="min-w-0 space-y-8">
            <section>
              <div className="mb-3 flex items-center justify-between">
                <h2 className="font-display text-lg font-medium text-ink">Live preview</h2>
                <span className="text-xs text-ink-faint">Updates as you edit props</span>
              </div>
              <PreviewFrame preview={entry.preview} previewProps={configuredProps} background={entry.previewBackground} fill={entry.previewFill} height="24rem" />
            </section>

            {editableProps.length > 0 && (
              <section>
                <div className="mb-3"><h2 className="font-display text-lg font-medium text-ink">Customize props</h2><p className="mt-1 text-sm text-ink-dim">Only practical, preview-safe options are editable. Your settings update the preview and example code.</p></div>
                <div className="grid gap-3 rounded-xl border border-hairline bg-surface p-4 sm:grid-cols-2">
                  {editableProps.map((prop) => {
                    const value = propValues[prop.name] ?? defaultValue(prop.type, prop.default)
                    const choices = [...prop.type.matchAll(/'([^']+)'/g)].map((match) => match[1])
                    return (
                      <label key={prop.name} className="min-w-0 text-sm text-ink-dim">
                        <span className="mb-1.5 block font-medium text-ink">{prop.name}</span>
                        {prop.type === 'boolean' ? (
                          <input type="checkbox" checked={Boolean(value)} onChange={(event) => setPropValues((current) => ({ ...current, [prop.name]: event.target.checked }))} className="h-4 w-4 accent-[var(--color-signal)]" />
                        ) : choices.length > 0 ? (
                          <select value={String(value)} onChange={(event) => setPropValues((current) => ({ ...current, [prop.name]: event.target.value }))} className="w-full rounded-lg border border-hairline bg-surface-2 px-3 py-2 text-sm text-ink outline-none focus:border-signal">
                            {choices.map((choice) => <option key={choice} value={choice}>{choice}</option>)}
                          </select>
                        ) : prop.type === 'number' ? (
                          <input type="number" value={Number(value)} onChange={(event) => setPropValues((current) => ({ ...current, [prop.name]: Number(event.target.value) }))} className="w-full rounded-lg border border-hairline bg-surface-2 px-3 py-2 text-sm text-ink outline-none focus:border-signal" />
                        ) : (
                          <input type={/(color|tint|background)/i.test(prop.name) ? 'text' : 'text'} value={String(value)} onChange={(event) => setPropValues((current) => ({ ...current, [prop.name]: event.target.value }))} className="w-full rounded-lg border border-hairline bg-surface-2 px-3 py-2 text-sm text-ink outline-none focus:border-signal" />
                        )}
                        <span className="mt-1 block text-xs text-ink-faint">{prop.description}</span>
                      </label>
                    )
                  })}
                </div>
                <div className="mt-3 flex justify-end"><button type="button" onClick={() => setPropValues(Object.fromEntries(editableProps.map((prop) => [prop.name, defaultValue(prop.type, prop.default)])))} className="text-xs text-ink-faint underline-offset-4 hover:text-ink hover:underline">Reset props</button></div>
              </section>
            )}

            <section>
              <h2 className="font-display text-lg font-medium text-ink">Installation</h2>
              <p className="mt-1.5 text-sm text-ink-dim">Install the dependencies this component needs.</p>
              <div className="mt-3 flex items-center justify-between rounded-lg border border-hairline bg-[#0d0d12] px-4 py-3"><code className="font-mono text-sm text-ink-dim">{entry.installCommand}</code><CopyButton value={entry.installCommand} slug={entry.slug} /></div>
              {entry.dependencies.length > 0 && <div className="mt-3 flex flex-wrap gap-1.5">{entry.dependencies.map((dep) => <Badge key={dep}>{dep}</Badge>)}</div>}
            </section>

            <section>
              <div className="mb-3 flex items-center justify-between"><div><h2 className="font-display text-lg font-medium text-ink">Usage with your props</h2><p className="mt-1 text-sm text-ink-dim">This snippet reflects your current preview settings.</p></div><CopyButton value={exampleCode} slug={entry.slug} label="Copy usage" /></div>
              <CodeBlock code={exampleCode} language="tsx" filename="Example.tsx" copySlug={entry.slug} />
            </section>
          </div>

          <aside className="min-w-0 xl:sticky xl:top-24 xl:self-start">
            <section>
              <h2 className="font-display text-lg font-medium text-ink">Full component source</h2>
              <p className="mt-1.5 text-sm text-ink-dim">Copy the original implementation, then use the configured example to apply your chosen props.</p>
              {sourceError && <p className="mt-2 text-xs text-ink-faint">{sourceError}</p>}
              <div className="mt-3"><CodeBlock code={source || entry.code || ''} language="tsx" filename={entry.sourcePath ?? `${entry.name}.tsx`} copySlug={entry.slug} /></div>
              {cssSource && <div className="mt-5"><h3 className="mb-2 text-sm font-medium text-ink">Component CSS</h3><CodeBlock code={cssSource} language="css" filename={entry.sourcePath?.replace(/\.tsx$/, '.css') ?? 'styles.css'} copySlug={entry.slug} /></div>}
            </section>
          </aside>
        </div>

        {entry.props.length > 0 && <section className="mt-10"><h2 className="font-display text-lg font-medium text-ink">All props</h2><div className="mt-3 overflow-x-auto rounded-lg border border-hairline"><table className="w-full border-collapse text-left text-sm"><thead><tr className="border-b border-hairline bg-surface-2 text-xs text-ink-faint"><th className="px-4 py-2.5 font-medium">Prop</th><th className="px-4 py-2.5 font-medium">Type</th><th className="px-4 py-2.5 font-medium">Default</th><th className="px-4 py-2.5 font-medium">Description</th></tr></thead><tbody>{entry.props.map((prop, i) => <tr key={prop.name} className={i !== entry.props.length - 1 ? 'border-b border-hairline-soft' : ''}><td className="px-4 py-2.5 font-mono text-[13px] text-signal-soft">{prop.name}</td><td className="px-4 py-2.5 font-mono text-[13px] text-ink-dim">{prop.type}</td><td className="px-4 py-2.5 font-mono text-[13px] text-ink-faint">{prop.default ?? '—'}</td><td className="px-4 py-2.5 text-ink-dim">{prop.description}</td></tr>)}</tbody></table></div></section>}

        {related.length > 0 && <section className="mt-14"><h2 className="font-display text-lg font-medium text-ink">More in {entry.category}</h2><div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{related.map((r, i) => <ComponentCard key={r.slug} entry={r} index={i} />)}</div></section>}
      </motion.div>
    </div>
  )
}
