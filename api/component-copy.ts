import { appwriteRequest, databasePath, env, json } from '../server/appwrite'
export const config = { runtime: 'edge' }

async function incrementCopy(collectionId: string, slug: string) {
  const documentPath = databasePath(collectionId, `/${encodeURIComponent(slug)}`)
  try {
    return await appwriteRequest(`${documentPath}/copies/increment`, {
      method: 'PATCH',
      body: JSON.stringify({ value: 1, min: 0 }),
    })
  } catch (error) {
    if ((error as { status?: number }).status !== 404) throw error
    try {
      await appwriteRequest(databasePath(collectionId), {
        method: 'POST',
        body: JSON.stringify({ documentId: slug, data: { slug, saves: 0, copies: 0 } }),
      })
    } catch (createError) {
      if ((createError as { status?: number }).status !== 409) throw createError
    }
    return appwriteRequest(`${documentPath}/copies/increment`, {
      method: 'PATCH',
      body: JSON.stringify({ value: 1, min: 0 }),
    })
  }
}

export default async function handler(request: Request): Promise<Response> {
  if (request.method !== 'POST') return json({ error: 'Method not allowed.' }, 405)
  let slug = ''
  try { slug = ((await request.json()) as { slug?: string }).slug ?? '' }
  catch { return json({ error: 'Invalid JSON body.' }, 400) }
  if (!/^[a-z0-9-]{1,80}$/.test(slug)) return json({ error: 'Invalid component slug.' }, 400)
  const collectionId = env('APPWRITE_COMPONENT_METRICS_COLLECTION_ID')
  if (!collectionId) return json({ error: 'Appwrite component metrics are not configured.' }, 503)
  try {
    const updated = await incrementCopy(collectionId, slug)
    return json({ copies: Number(updated.copies ?? 0) })
  } catch (error) {
    return json({ error: error instanceof Error ? error.message : 'Unable to update copy count.' }, 503)
  }
}
