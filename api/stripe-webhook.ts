import { env, json, updatePurchase } from '../server/appwrite'
export const config = { runtime: 'edge' }
function hex(buffer: ArrayBuffer): string { return Array.from(new Uint8Array(buffer), (byte) => byte.toString(16).padStart(2, '0')).join('') }
function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false
  let mismatch = 0
  for (let i = 0; i < a.length; i += 1) mismatch |= a.charCodeAt(i) ^ b.charCodeAt(i)
  return mismatch === 0
}
export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)
  const secret = env('STRIPE_WEBHOOK_SECRET')
  if (!secret) return json({ error: 'Stripe webhook is not configured.' }, 503)
  const payload = await request.text()
  const signature = request.headers.get('stripe-signature') ?? ''
  const parts = Object.fromEntries(signature.split(',').map((part) => part.split('=')))
  const timestamp = parts.t
  const supplied = parts.v1
  if (!timestamp || !supplied || Math.abs(Date.now() / 1000 - Number(timestamp)) > 300) return json({ error: 'Invalid webhook signature.' }, 400)
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
  const digest = await crypto.subtle.sign('HMAC', key, new TextEncoder().encode(`${timestamp}.${payload}`))
  if (!safeEqual(hex(digest), supplied)) return json({ error: 'Invalid webhook signature.' }, 400)
  try {
    const event = JSON.parse(payload) as { type?: string; data?: { object?: { payment_status?: string; metadata?: { purchaseId?: string } } } }
    if (event.type === 'checkout.session.completed' && event.data?.object?.payment_status === 'paid') {
      const id = event.data.object.metadata?.purchaseId
      if (id && /^[0-9a-f-]{36}$/i.test(id)) await updatePurchase(id, { status: 'paid', paidAt: new Date().toISOString() })
    }
    return json({ received: true })
  } catch { return json({ error: 'Webhook processing failed.' }, 500) }
}
