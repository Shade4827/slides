import { createReadStream, existsSync, statSync } from 'node:fs'
import type { IncomingMessage } from 'node:http'
import { extname, join, normalize, relative, resolve, sep } from 'node:path'

const MIME_TYPES: Record<string, string> = {
  '.css': 'text/css; charset=utf-8',
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml',
  '.webp': 'image/webp',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
}

/** Minimal Vite plugin shape — avoid importing `vite` (not a direct dependency). */
type VitePlugin = {
  name: string
  configureServer?: (server: {
    middlewares: {
      use: (
        handler: (
          req: IncomingMessage,
          res: { statusCode: number; setHeader: (name: string, value: string) => void; end?: unknown },
          next: () => void,
        ) => void,
      ) => void
    }
  }) => void
}

function isInsidePublic(publicDir: string, candidate: string): boolean {
  const relativePath = relative(publicDir, candidate)
  return (
    relativePath !== '' &&
    !relativePath.startsWith(`..${sep}`) &&
    relativePath !== '..' &&
    !relativePath.includes(`..${sep}`)
  )
}

function slideIdFromReferer(req: IncomingMessage): string | undefined {
  const referer = req.headers.referer
  if (!referer) return undefined
  try {
    const { pathname } = new URL(referer)
    const match = pathname.match(/^\/slides\/([^/]+)/)
    return match?.[1]
  } catch {
    return undefined
  }
}

/**
 * In Nuxt Vite-server / nitro-vite dev, public .js/.css under /slides are
 * rewritten to publicAssetsURL stubs. Serve those files from disk first.
 *
 * Also map absolute `/images/*` requests (Slidev frontmatter paths that ignore
 * `--base`) back to the active slide via the Referer header.
 */
export function servePublicSlides(): VitePlugin {
  const publicDir = resolve(process.cwd(), 'public')

  return {
    name: 'serve-public-slides',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const rawUrl = req.url
        if (!rawUrl) return next()

        const pathname = decodeURIComponent(rawUrl.split('?', 1)[0] ?? '')
        let candidate: string | undefined

        if (pathname.startsWith('/slides/')) {
          candidate = normalize(join(publicDir, pathname))
        } else if (pathname.startsWith('/images/')) {
          const slideId = slideIdFromReferer(req)
          if (slideId) {
            candidate = normalize(join(publicDir, 'slides', slideId, pathname))
          }
        }

        if (!candidate) return next()
        if (!isInsidePublic(publicDir, candidate)) return next()
        if (!existsSync(candidate) || !statSync(candidate).isFile()) return next()

        const contentType = MIME_TYPES[extname(candidate)] ?? 'application/octet-stream'
        res.statusCode = 200
        res.setHeader('Content-Type', contentType)
        res.setHeader('Cache-Control', 'no-cache')
        createReadStream(candidate).pipe(res as NodeJS.WritableStream)
      })
    },
  }
}
