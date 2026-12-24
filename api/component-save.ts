import { appwriteRequest, databasePath, env, json } from '../server/appwrite'
export const config = { runtime: 'edge' }
export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'GET' && request.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  const url = new URL(request.url)
  let slug = url.searchParams.get('slug') ?? ''
  if (request.method === 'POST') {
    try { slug = ((await request.json()) as { slug?: string }).slug ?? '' }
    catch { return json({ error: 'Invalid JSON body.' }, 400) }
  }
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return json({ error: 'Invalid component slug.' }, 400)
  const collectionId = env('APPWRITE_COMPONENT_METRICS_COLLECTION_ID')
  if (!collectionId) return json({ error: 'Appwrite component metrics are not configured.' }, 503)
  const path = databasePath(collectionId, `/${encodeURIComponent(slug)}`)
  try {
    if (request.method === 'GET') {
      try {
        const doc = await appwriteRequest(path)
        return json({ saves: Number(doc.saves ?? 0), copies: Number(doc.copies ?? 0) })
      } catch (error) {
        if ((error as { status?: number }).status === 404) return json({ saves: 0, copies: 0 })
        throw error
      }
    }
    try { await appwriteRequest(path) }
    catch (error) {
      if ((error as { status?: number }).status !== 404) throw error
      try {
        await appwriteRequest(databasePath(collectionId), {
          method: 'POST',
          body: JSON.stringify({ documentId: slug, data: { slug, saves: 0, copies: 0 } }),
        })
      } catch (createError) {
        if ((createError as { status?: number }).status !== 409) throw createError
      }
    }
    const updated = await appwriteRequest(`${path}/saves/increment`, { method: 'PATCH', body: JSON.stringify({ value: 1, min: 0 }) })
    return json({ saves: Number(updated.saves ?? 0), copies: Number(updated.copies ?? 0) })
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : 'Unable to update save count.' }, 503)
  }
}
