declare const process: { env: Record<string, string | undefined> }
export function env(name: string): string { return process.env[name] ?? '' }
export function json(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), { status, headers: { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' } })
}
export function requiredEnv(...names: string[]): string[] {
  const values = names.map(env)
  if (values.some((value) => !value)) throw new Error(`Missing server configuration: ${names.filter((name) => !env(name)).join(', ')}`)
  return values
}
function appwriteBase() {
  const [endpoint, projectId, apiKey, databaseId] = requiredEnv('APPWRITE_ENDPOINT', 'APPWRITE_PROJECT_ID', 'APPWRITE_API_KEY', 'APPWRITE_DATABASE_ID')
  return { endpoint: endpoint.replace(/\/$/, ''), projectId, apiKey, databaseId }
}
export async function appwriteRequest(path: string, init: RequestInit = {}): Promise<Record<string, unknown>> {
  const { endpoint, projectId, apiKey } = appwriteBase()
  const response = await fetch(`${endpoint}${path}`, { ...init, headers: { 'Content-Type': 'application/json', 'X-Appwrite-Project': projectId, 'X-Appwrite-Key': apiKey, ...init.headers } })
  const text = await response.text()
  const data = text ? JSON.parse(text) as Record<string, unknown> : {}
  if (!response.ok) { const error = new Error(String(data.message ?? `Appwrite request failed (${response.status})`)); Object.assign(error, { status: response.status }); throw error }
  return data
}
export function databasePath(collectionId: string, suffix = ''): string {
  const { databaseId } = appwriteBase()
  return `/databases/${encodeURIComponent(databaseId)}/collections/${encodeURIComponent(collectionId)}/documents${suffix}`
}
export async function createPurchase(id: string, data: Record<string, unknown>): Promise<void> {
  const [collectionId] = requiredEnv('APPWRITE_PURCHASES_COLLECTION_ID')
  await appwriteRequest(databasePath(collectionId), { method: 'POST', body: JSON.stringify({ documentId: id, data }) })
}
export async function getPurchase(id: string): Promise<Record<string, unknown> | null> {
  const [collectionId] = requiredEnv('APPWRITE_PURCHASES_COLLECTION_ID')
  try { return await appwriteRequest(databasePath(collectionId, `/${encodeURIComponent(id)}`)) }
  catch (error) { if ((error as { status?: number }).status === 404) return null; throw error }
}
export async function updatePurchase(id: string, data: Record<string, unknown>): Promise<void> {
  const [collectionId] = requiredEnv('APPWRITE_PURCHASES_COLLECTION_ID')
  await appwriteRequest(databasePath(collectionId, `/${encodeURIComponent(id)}`), { method: 'PATCH', body: JSON.stringify({ data }) })
}
export async function findPurchaseByCheckout(checkoutId: string): Promise<Record<string, unknown> | null> {
  const [collectionId] = requiredEnv('APPWRITE_PURCHASES_COLLECTION_ID')
  const query = JSON.stringify({ method: 'equal', attribute: 'providerCheckoutId', values: [checkoutId] })
  const result = await appwriteRequest(`${databasePath(collectionId)}?queries[]=${encodeURIComponent(query)}&limit=1`)
  const docs = result.documents
  return Array.isArray(docs) && docs.length ? docs[0] as Record<string, unknown> : null
}
