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
import SaveButton from '@/components/ui/SaveButton'
import CopyCount from '@/components/ui/CopyCount'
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
  if (/^(children|className|style|items|data|slides|images|children|render|renderer|on[A-Z]|on[a-z])/.test(prop.name)) return false
  if (/(callback|function|reactnode|element|node\[\]|\[\])/.test(prop.type.toLowerCase())) return false
  if (['string', 'number', 'boolean'].includes(prop.type)) return true
  return /^(?:'[^']+'\s*\|\s*)*'[^']+'$/.test(prop.type.trim())
}


type EditableValue = string | number | boolean

function propGroup(name: string) {
  if (/color|background|gradient|tint/i.test(name)) return 'Appearance'
  if (/size|width|height|radius|padding|gap|spacing|columns|rows|scale|opacity/i.test(name)) return 'Layout'
  if (/speed|delay|duration|rotation|angle|frequency|intensity|strength|parallax/i.test(name)) return 'Motion'
  if (/text|label|title|placeholder|image|src|url|direction|variant|position|align|mode|theme/i.test(name)) return 'Content'
  return 'Options'
}

function numericRange(name: string, value: number) {
  if (/opacity/i.test(name)) return { min: 0, max: 1, step: 0.01 }
  if (/speed|duration|delay/i.test(name)) return { min: 0, max: 10, step: 0.05 }
  if (/rotation|angle/i.test(name)) return { min: -360, max: 360, step: 1 }
  if (/scale/i.test(name)) return { min: 0.1, max: 3, step: 0.05 }
  if (/radius/i.test(name)) return { min: 0, max: 100, step: 1 }
  if (/size|width|height|padding|gap|spacing/i.test(name)) return { min: 0, max: 1000, step: 1 }
  return { min: Math.min(0, value * 2), max: Math.max(100, value * 2), step: 1 }
}

function PropControl({ name, type, description, value, onChange }: {
  name: string
  type: string
  description: string
  value: EditableValue
  onChange: (value: EditableValue) => void
}) {
  const choices = [...type.matchAll(/'([^']+)'/g)].map((match) => match[1])
  const range = type === 'number' ? numericRange(name, Number(value)) : null
  const isColor = /color|tint/i.test(name) && type === 'string' && /^#(?:[0-9a-f]{3,8})$/i.test(String(value))
  return (
    <label className="block min-w-0 rounded-lg border border-hairline-soft bg-surface-2/60 p-3">
      <span className="mb-1 block text-sm font-medium text-ink">{name}</span>
      {type === 'boolean' ? (
        <span className="flex items-center gap-2 py-1">
          <input type="checkbox" checked={Boolean(value)} onChange={(event) => onChange(event.target.checked)} className="h-4 w-4 accent-[var(--color-signal)]" />
          <span className="text-xs text-ink-dim">{value ? 'Enabled' : 'Disabled'}</span>
        </span>
      ) : choices.length > 0 ? (
        <select value={String(value)} onChange={(event) => onChange(event.target.value)} className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-signal">
          {choices.map((choice) => <option key={choice} value={choice}>{choice}</option>)}
        </select>
      ) : type === 'number' && range ? (
        <div className="flex items-center gap-3">
          <input aria-label={name} type="range" min={range.min} max={range.max} step={range.step} value={Number(value)} onChange={(event) => onChange(Number(event.target.value))} className="min-w-0 flex-1 accent-[var(--color-signal)]" />
          <input aria-label={name + ' exact value'} type="number" min={range.min} max={range.max} step={range.step} value={Number(value)} onChange={(event) => onChange(Number(event.target.value))} className="w-20 rounded-md border border-hairline bg-surface px-2 py-1.5 font-mono text-xs text-ink" />
        </div>
      ) : isColor ? (
        <div className="flex items-center gap-2">
          <input aria-label={name + ' color'} type="color" value={String(value)} onChange={(event) => onChange(event.target.value)} className="h-9 w-12 cursor-pointer rounded border-0 bg-transparent" />
          <input type="text" value={String(value)} onChange={(event) => onChange(event.target.value)} className="min-w-0 flex-1 rounded-lg border border-hairline bg-surface px-3 py-2 font-mono text-xs text-ink" />
        </div>
      ) : (
        <input type="text" value={String(value)} onChange={(event) => onChange(event.target.value)} className="w-full rounded-lg border border-hairline bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-signal" />
      )}
      <span className="mt-1.5 block text-xs leading-relaxed text-ink-faint">{description}</span>
    </label>
  )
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
  const source = loadedSource && loadedSource.slug === entry?.slug ? loadedSource.source : ''
  const cssSource = loadedSource && loadedSource.slug === entry?.slug ? loadedSource.css : null

  const editableProps = useMemo(() => entry?.props.filter(isEditableProp) ?? [], [entry])
  const propGroups = useMemo(() => editableProps.reduce<Record<string, typeof editableProps>>((groups, prop) => {
    const group = propGroup(prop.name)
    ;(groups[group] ??= []).push(prop)
    return groups
  }, {}), [editableProps])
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
                <div className="mb-3 flex items-end justify-between gap-3">
                  <div><h2 className="font-display text-lg font-medium text-ink">Customize props</h2><p className="mt-1 text-sm text-ink-dim">Adjust a few useful settings. Preview and code stay in sync.</p></div>
                  <button type="button" onClick={() => setPropValues(Object.fromEntries(editableProps.map((prop) => [prop.name, defaultValue(prop.type, prop.default)])))} className="shrink-0 text-xs text-ink-faint underline-offset-4 hover:text-ink hover:underline">Reset all</button>
                </div>
                <div className="space-y-2 rounded-xl border border-hairline bg-surface p-3 sm:p-4">
                  {Object.entries(propGroups).map(([group, props], index) => (
                    <details key={group} open={index === 0} className="group rounded-lg border border-hairline-soft bg-surface-2/40">
                      <summary className="flex cursor-pointer list-none items-center justify-between px-3 py-3 text-sm font-medium text-ink">
                        <span>{group}<span className="ml-2 text-xs font-normal text-ink-faint">{props.length}</span></span>
                        <span className="text-ink-faint transition-transform group-open:rotate-180">⌄</span>
                      </summary>
                      <div className="grid gap-2 border-t border-hairline-soft p-2 sm:grid-cols-2">
                        {props.map((prop) => {
                          const value = propValues[prop.name] ?? defaultValue(prop.type, prop.default)
                          return <PropControl key={prop.name} name={prop.name} type={prop.type} description={prop.description} value={value} onChange={(next) => setPropValues((current) => ({ ...current, [prop.name]: next }))} />
                        })}
                      </div>
                    </details>
                  ))}
                </div>
                <p className="mt-2 text-xs text-ink-faint">Complex props, event handlers and React children remain unchanged and are documented below.</p>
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
