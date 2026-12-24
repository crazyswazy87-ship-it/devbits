const sourceLoaders = import.meta.glob('../components/showcase/*.tsx', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
const styleLoaders = import.meta.glob('../components/showcase/*.css', { query: '?raw', import: 'default' }) as Record<string, () => Promise<string>>
export async function loadComponentSource(filename: string): Promise<{ source: string; css: string | null }> {
  const safeName = filename.split('/').pop() ?? ''
  if (!/^[\w.-]+\.tsx$/.test(safeName)) throw new Error('Invalid component source path.')
  const key = `../components/showcase/${safeName}`
  const loader = sourceLoaders[key]
  if (!loader) throw new Error('Component source is unavailable.')
  const cssLoader = styleLoaders[key.replace(/\.tsx$/, '.css')]
  const [source, css] = await Promise.all([loader(), cssLoader ? cssLoader() : Promise.resolve(null)])
  return { source, css }
}
