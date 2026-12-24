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
