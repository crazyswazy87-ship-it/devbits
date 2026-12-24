import { useEffect, useRef, useState, type FormEvent } from 'react'
import { CreditCard, Download, LoaderCircle, Smartphone, X } from 'lucide-react'
interface Props { slug: string; name: string; source: string; css?: string | null }
type Provider = 'mpesa' | 'stripe'
function downloadText(content: string, filename: string, mime: string) {
  const url = URL.createObjectURL(new Blob([content], { type: mime }))
  const anchor = document.createElement('a'); anchor.href = url; anchor.download = filename
  document.body.appendChild(anchor); anchor.click(); anchor.remove()
  window.setTimeout(() => URL.revokeObjectURL(url), 1000)
}
export default function PurchaseButton({ slug, name, source, css }: Props) {
  const [purchaseId, setPurchaseId] = useState(() => new URLSearchParams(window.location.search).get('purchaseId') ?? '')
  const [open, setOpen] = useState(() => Boolean(new URLSearchParams(window.location.search).get('purchaseId')))
  const [provider, setProvider] = useState<Provider>('mpesa')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [status, setStatus] = useState(() => new URLSearchParams(window.location.search).has('purchaseId') ? 'Checking your payment…' : '')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const downloaded = useRef(false)

  useEffect(() => {
    if (!purchaseId || !source || downloaded.current) return
    let cancelled = false
    let timer = 0
    const check = async () => {
      try {
        const response = await fetch(`/api/purchase-status?purchaseId=${encodeURIComponent(purchaseId)}`)
        const data = await response.json() as { status?: string }
        if (cancelled) return
        if (response.ok && data.status === 'paid') {
          downloaded.current = true
          downloadText(source, `${slug}.tsx`, 'text/plain;charset=utf-8')
          if (css) downloadText(css, `${slug}.css`, 'text/css;charset=utf-8')
          setStatus('Payment verified. Your component files have been downloaded.')
          window.history.replaceState({}, '', window.location.pathname)
          return
        }
        if (data.status === 'failed') { setError('The payment was not completed. Please try again.'); setPurchaseId(''); return }
        setStatus('Waiting for payment confirmation…')
        timer = window.setTimeout(check, 3500)
      } catch { if (!cancelled) timer = window.setTimeout(check, 5000) }
    }
    void check()
    return () => { cancelled = true; window.clearTimeout(timer) }
  }, [purchaseId, source, css, slug])

  async function startCheckout(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setBusy(true); setError(''); setStatus('Starting secure checkout…')
    try {
      const response = await fetch('/api/checkout', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ componentSlug: slug, provider, email, phone }) })
      const data = await response.json() as { purchaseId?: string; checkoutUrl?: string; error?: string }
      if (!response.ok || !data.purchaseId) throw new Error(data.error || 'Unable to start checkout.')
      setPurchaseId(data.purchaseId)
      if (provider === 'stripe' && data.checkoutUrl) { window.location.assign(data.checkoutUrl); return }
      setStatus('An M-Pesa prompt has been sent to your phone. Enter your PIN to approve.')
    } catch (e) { setError(e instanceof Error ? e.message : 'Checkout failed.'); setStatus('') }
    finally { setBusy(false) }
  }

  return <>
    <button type="button" onClick={() => { setError(''); setStatus(''); setOpen(true) }} disabled={!source} className="inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-signal px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-signal/85 disabled:cursor-not-allowed disabled:opacity-50"><Download size={15} />Download full component</button>
    {open && <div className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget && !purchaseId) setOpen(false) }}>
      <section role="dialog" aria-modal="true" aria-labelledby="purchase-title" className="w-full max-w-md rounded-2xl border border-hairline bg-surface p-5 shadow-2xl sm:p-6">
        <div className="flex items-start justify-between gap-4"><div><h2 id="purchase-title" className="font-display text-lg font-semibold text-ink">Get {name}</h2><p className="mt-1 text-sm text-ink-dim">Pay securely, then download the actual source{css ? ' and stylesheet' : ''}.</p><p className="mt-2 text-xs text-ink-faint">{import.meta.env.VITE_COMPONENT_PRICE_LABEL || 'Price shown at checkout'}</p></div><button type="button" onClick={() => setOpen(false)} className="rounded-md p-1 text-ink-faint hover:text-ink" aria-label="Close payment dialog"><X size={18} /></button></div>
        <form onSubmit={startCheckout} className="mt-5 space-y-4">
          <label className="block text-sm text-ink-dim">Email for your purchase<input required type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" className="mt-1.5 w-full rounded-lg border border-hairline bg-surface-2 px-3 py-2.5 text-sm text-ink outline-none focus:border-signal" /></label>
          <div><p className="mb-2 text-sm text-ink-dim">Payment method</p><div className="grid grid-cols-2 gap-2">
            <button type="button" onClick={() => setProvider('mpesa')} className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm ${provider === 'mpesa' ? 'border-flux bg-flux/10 text-ink' : 'border-hairline text-ink-dim'}`}><Smartphone size={16} />M-Pesa</button>
            <button type="button" onClick={() => setProvider('stripe')} className={`flex min-h-11 items-center justify-center gap-2 rounded-lg border px-3 text-sm ${provider === 'stripe' ? 'border-flux bg-flux/10 text-ink' : 'border-hairline text-ink-dim'}`}><CreditCard size={16} />Stripe</button>
          </div></div>
          {provider === 'mpesa' && <label className="block text-sm text-ink-dim">M-Pesa phone number<input required type="tel" inputMode="tel" autoComplete="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="07XXXXXXXX or 2547XXXXXXXX" className="mt-1.5 w-full rounded-lg border border-hairline bg-surface-2 px-3 py-2.5 text-sm text-ink outline-none focus:border-signal" /></label>}
          {error && <p role="alert" className="rounded-lg border border-ember/30 bg-ember/10 p-3 text-sm text-ember">{error}</p>}
          {status && <p aria-live="polite" className="rounded-lg border border-hairline bg-surface-2 p-3 text-sm text-ink-dim">{status}</p>}
          <button type="submit" disabled={busy || Boolean(purchaseId)} className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-signal px-4 py-2.5 text-sm font-semibold text-white disabled:opacity-60">{busy && <LoaderCircle size={16} className="animate-spin" />}{busy ? 'Connecting…' : provider === 'mpesa' ? 'Pay with M-Pesa' : 'Continue to Stripe'}</button>
          <p className="text-xs leading-relaxed text-ink-faint">The download unlocks only after the payment provider confirms the transaction. Prices are configured by the site owner.</p>
        </form>
      </section>
    </div>}
  </>
}
