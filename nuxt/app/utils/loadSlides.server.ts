import type { SlideCard } from '~/types/SlideCard'

type AssetFetcher = {
  fetch: (request: Request) => Promise<Response>
}

export async function loadSlidesOnServer(
  requestUrl: URL,
  event: ReturnType<typeof useRequestEvent>,
): Promise<SlideCard[]> {
  const slides = (await readSlidesFromAssets(requestUrl, event)) ?? (await readSlidesFromDisk())
  if (!slides) {
    throw createError({
      statusCode: 404,
      statusMessage: 'slides.json was not generated',
    })
  }
  return slides
}

async function readSlidesFromAssets(
  requestUrl: URL,
  event: ReturnType<typeof useRequestEvent>,
): Promise<SlideCard[] | undefined> {
  const assets = await getAssetFetcher(event)
  if (!assets) return undefined

  const url = new URL(requestUrl.href)
  url.pathname = '/slides.json'
  url.search = ''
  const response = await assets.fetch(new Request(url))
  if (!response.ok) return undefined
  return response.json() as Promise<SlideCard[]>
}

async function getAssetFetcher(
  event: ReturnType<typeof useRequestEvent>,
): Promise<AssetFetcher | undefined> {
  const cloudflare = event?.context.cloudflare as { env?: { ASSETS?: AssetFetcher } } | undefined
  if (cloudflare?.env?.ASSETS) return cloudflare.env.ASSETS

  // The Vite server builder does not set Nitro's event.context.cloudflare.
  // A non-literal import keeps the client Vite build from resolving
  // `cloudflare:workers`. The Workers runtime resolves it on the server.
  try {
    const specifier = 'cloudflare:workers'
    const workers = (await import(/* @vite-ignore */ specifier)) as {
      env?: { ASSETS?: AssetFetcher }
    }
    return workers.env?.ASSETS
  } catch {
    return undefined
  }
}

async function readSlidesFromDisk(): Promise<SlideCard[] | undefined> {
  try {
    const fsSpecifier = 'node:fs/promises'
    const pathSpecifier = 'node:path'
    const { readFile } = (await import(
      /* @vite-ignore */ fsSpecifier
    )) as typeof import('node:fs/promises')
    const { join } = (await import(/* @vite-ignore */ pathSpecifier)) as typeof import('node:path')
    const json = await readFile(join(process.cwd(), 'public', 'slides.json'), 'utf8')
    return JSON.parse(json) as SlideCard[]
  } catch {
    return undefined
  }
}
