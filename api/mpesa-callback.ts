import { env, findPurchaseByCheckout, json, requiredEnv, updatePurchase } from '../server/appwrite'
export const config = { runtime: 'edge' }
async function verifyStk(checkoutId: string): Promise<boolean> {
  const [shortcode, passkey, key, secret] = requiredEnv('MPESA_SHORTCODE', 'MPESA_PASSKEY', 'MPESA_CONSUMER_KEY', 'MPESA_CONSUMER_SECRET')
  const base = env('MPESA_ENV') === 'production' ? 'https://api.safaricom.co.ke' : 'https://sandbox.safaricom.co.ke'
  const auth = await fetch(`${base}/oauth/v1/generate?grant_type=client_credentials`, { headers: { Authorization: `Basic ${btoa(`${key}:${secret}`)}` } })
  const token = await auth.json() as { access_token?: string }
  if (!auth.ok || !token.access_token) return false
  const timestamp = new Date().toISOString().replace(/[-:TZ.]/g, '').slice(0, 14)
  const response = await fetch(`${base}/mpesa/stkpushquery/v1/query`, {
    method: 'POST', headers: { Authorization: `Bearer ${token.access_token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({ BusinessShortCode: shortcode, Password: btoa(`${shortcode}${passkey}${timestamp}`), Timestamp: timestamp, CheckoutRequestID: checkoutId }),
  })
  const data = await response.json() as { ResponseCode?: string; ResultCode?: string | number }
  return response.ok && data.ResponseCode === '0' && String(data.ResultCode) === '0'
}
export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)
  try {
    const body = await request.json() as { Body?: { stkCallback?: { CheckoutRequestID?: string; ResultCode?: number; ResultDesc?: string } } }
    const callback = body.Body?.stkCallback
    const checkoutId = callback?.CheckoutRequestID
    if (!checkoutId) return json({ ResultCode: 0, ResultDesc: 'Ignored callback without checkout ID.' })
    const purchase = await findPurchaseByCheckout(checkoutId)
    if (!purchase || typeof purchase.$id !== 'string') return json({ ResultCode: 0, ResultDesc: 'Purchase not found.' })
    if (callback?.ResultCode !== 0) {
      await updatePurchase(purchase.$id, { status: 'failed', failureReason: callback?.ResultDesc ?? 'Payment cancelled', updatedAt: new Date().toISOString() })
      return json({ ResultCode: 0, ResultDesc: 'Payment failure recorded.' })
    }
    const verified = await verifyStk(checkoutId)
    if (verified) await updatePurchase(purchase.$id, { status: 'paid', paidAt: new Date().toISOString() })
    return json({ ResultCode: 0, ResultDesc: verified ? 'Payment verified.' : 'Verification pending.' })
  } catch {
    return json({ ResultCode: 0, ResultDesc: 'Callback received; verification pending.' })
  }
}
