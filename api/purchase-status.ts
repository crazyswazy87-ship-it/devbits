import { getPurchase, json } from '../server/appwrite'
export const config = { runtime: 'edge' }
export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'GET') return json({ error: 'Method not allowed.' }, 405)
  const id = new URL(request.url).searchParams.get('purchaseId') ?? ''
  if (!/^[0-9a-f-]{36}$/i.test(id)) return json({ error: 'Invalid purchase reference.' }, 400)
  try {
    const purchase = await getPurchase(id)
    if (!purchase) return json({ error: 'Purchase not found.' }, 404)
    return json({ status: purchase.status, componentSlug: purchase.componentSlug })
  } catch (error) { return json({ error: error instanceof Error ? error.message : 'Could not verify payment.' }, 503) }
}
