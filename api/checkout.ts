import { createPurchase, env, json, requiredEnv, updatePurchase } from '../server/appwrite'
export const config = { runtime: 'edge' }
function normalizePhone(value: string): string {
  const digits = value.replace(/\D/g, '')
  if (/^0[17]\d{8}$/.test(digits)) return `254${digits.slice(1)}`
  if (/^254[17]\d{8}$/.test(digits)) return digits
  throw new Error('Enter a valid Kenyan M-Pesa number, e.g. 07XXXXXXXX.')
}
async function getMpesaToken(): Promise<string> {
  const [key, secret] = requiredEnv('MPESA_CONSUMER_KEY', 'MPESA_CONSUMER_SECRET')
  const base = env('MPESA_ENV') === 'production' ? 'https://api.safaricom.co.ke' : 'https://sandbox.safaricom.co.ke'
  const response = await fetch(`${base}/oauth/v1/generate?grant_type=client_credentials`, { headers: { Authorization: `Basic ${btoa(`${key}:${secret}`)}` } })
  const data = await response.json() as { access_token?: string; errorMessage?: string }
  if (!response.ok || !data.access_token) throw new Error(data.errorMessage ?? 'Could not authenticate with Daraja.')
  return data.access_token
}
export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)
  try {
    const body = await request.json() as { componentSlug?: string; provider?: string; email?: string; phone?: string }
    const slug = body.componentSlug ?? ''
    const provider = body.provider
    const email = (body.email ?? '').trim().toLowerCase()
    if (!/^[a-z0-9-]{1,80}$/.test(slug)) return json({ error: 'Invalid component.' }, 400)
    if (!/^\S+@\S+\.\S+$/.test(email)) return json({ error: 'Enter a valid email address.' }, 400)
    if (provider !== 'mpesa' && provider !== 'stripe') return json({ error: 'Choose M-Pesa or Stripe.' }, 400)
    const appUrl = env('APP_URL').replace(/\/$/, '')
    if (!appUrl.startsWith('https://')) return json({ error: 'APP_URL must be your public HTTPS domain.' }, 503)
    const purchaseId = crypto.randomUUID()
    const amountKes = Number(env('COMPONENT_PRICE_KES'))
    const amountUsd = Number(env('COMPONENT_PRICE_USD_CENTS'))
    const amount = provider === 'mpesa' ? amountKes : amountUsd
    if (!Number.isSafeInteger(amount) || amount <= 0) return json({ error: provider === 'mpesa' ? 'Set COMPONENT_PRICE_KES on the server.' : 'Set COMPONENT_PRICE_USD_CENTS on the server.' }, 503)
    await createPurchase(purchaseId, { componentSlug: slug, email, provider, status: 'pending', amount, currency: provider === 'mpesa' ? 'KES' : 'USD', createdAt: new Date().toISOString() })
    if (provider === 'mpesa') {
      const phone = normalizePhone(body.phone ?? '')
      const [shortcode, passkey, callbackUrl] = requiredEnv('MPESA_SHORTCODE', 'MPESA_PASSKEY', 'MPESA_CALLBACK_URL')
      if (!callbackUrl.startsWith('https://')) throw new Error('MPESA_CALLBACK_URL must be HTTPS.')
      const token = await getMpesaToken()
      const timestamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14)
      const password = btoa(`${shortcode}${passkey}${timestamp}`)
      const base = env('MPESA_ENV') === 'production' ? 'https://api.safaricom.co.ke' : 'https://sandbox.safaricom.co.ke'
      const response = await fetch(`${base}/mpesa/stkpush/v1/processrequest`, {
        method: 'POST', headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
        body: JSON.stringify({ BusinessShortCode: shortcode, Password: password, Timestamp: timestamp, TransactionType: 'CustomerPayBillOnline', Amount: amountKes, PartyA: phone, PartyB: shortcode, PhoneNumber: phone, CallBackURL: callbackUrl, AccountReference: `DB${purchaseId.replace(/-/g, '').slice(0, 10)}`, TransactionDesc: 'Devbits' }),
      })
      const result = await response.json() as { ResponseCode?: string; CheckoutRequestID?: string; errorMessage?: string; ResponseDescription?: string }
      if (!response.ok || result.ResponseCode !== '0' || !result.CheckoutRequestID) throw new Error(result.errorMessage ?? result.ResponseDescription ?? 'Daraja did not accept the STK request.')
      await updatePurchase(purchaseId, { providerCheckoutId: result.CheckoutRequestID, phone })
      return json({ purchaseId, provider: 'mpesa' })
    }
    const stripeKey = env('STRIPE_SECRET_KEY')
    if (!stripeKey) throw new Error('Stripe is not configured on the server.')
    const form = new URLSearchParams({
      mode: 'payment', customer_email: email,
      success_url: `${appUrl}/components/${slug}?purchaseId=${purchaseId}`,
      cancel_url: `${appUrl}/components/${slug}?payment=cancelled`,
      'line_items[0][quantity]': '1', 'line_items[0][price_data][currency]': 'usd',
      'line_items[0][price_data][unit_amount]': String(amountUsd),
      'line_items[0][price_data][product_data][name]': `Devbits component: ${slug}`,
      'metadata[purchaseId]': purchaseId, 'metadata[componentSlug]': slug,
    })
    const response = await fetch('https://api.stripe.com/v1/checkout/sessions', { method: 'POST', headers: { Authorization: `Bearer ${stripeKey}`, 'Content-Type': 'application/x-www-form-urlencoded' }, body: form })
    const session = await response.json() as { id?: string; url?: string; error?: { message?: string } }
    if (!response.ok || !session.url || !session.id) throw new Error(session.error?.message ?? 'Stripe checkout could not be created.')
    await updatePurchase(purchaseId, { providerCheckoutId: session.id })
    return json({ purchaseId, provider: 'stripe', checkoutUrl: session.url })
  } catch (error) { return json({ error: error instanceof Error ? error.message : 'Checkout could not be started.' }, 400) }
}
