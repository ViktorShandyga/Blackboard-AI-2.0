import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { Readable } from 'node:stream'

function createAudiusStreamPlugin() {
  return {
    name: 'blackboard-audius-stream',
    configureServer(server) {
      server.middlewares.use('/api/audius-stream', async (request, response) => {
        try {
          if (request.method === 'HEAD') {
            response.statusCode = 200
            response.setHeader('Content-Type', 'audio/mpeg')
            response.setHeader('Accept-Ranges', 'bytes')
            response.end()
            return
          }

          const match = (request.url || '').match(/^\/([^/?]+)/)
          const id = match?.[1]
          if (!id) {
            response.statusCode = 400
            response.end('Missing track id')
            return
          }

          const candidates = [
            `https://api.audius.co/v1/tracks/${encodeURIComponent(id)}/stream?app_name=BlackboardAI&skip_play_count=true`,
          ]

          const metadataResponse = await fetch(`https://api.audius.co/v1/tracks/${encodeURIComponent(id)}?app_name=BlackboardAI`)
          if (metadataResponse.ok) {
            const metadata = await metadataResponse.json()
            const track = metadata.data
            if (track?.stream?.url) candidates.push(track.stream.url)
            if (Array.isArray(track?.stream?.mirrors)) {
              for (const mirror of track.stream.mirrors) {
                candidates.push(`${mirror}/tracks/cidstream/${track.track_cid}`)
              }
            }
          }

          for (const url of candidates) {
            try {
              const controller = new AbortController()
              const timeoutId = setTimeout(() => controller.abort(), 12000)
              const upstream = await fetch(url, { redirect: 'follow', signal: controller.signal })
              clearTimeout(timeoutId)
              if (!upstream.ok || !upstream.body) continue
              const contentType = upstream.headers.get('content-type')
              if (contentType && !contentType.includes('audio') && !contentType.includes('octet-stream') && !contentType.includes('mpeg')) continue
              response.statusCode = 200
              response.setHeader('Content-Type', contentType || 'audio/mpeg')
              response.setHeader('Accept-Ranges', 'bytes')
              response.setHeader('Cache-Control', 'public, max-age=3600')
              Readable.fromWeb(upstream.body).pipe(response)
              return
            } catch {
              // Try another source.
            }
          }

          response.statusCode = 502
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify({ error: 'Audius full stream unavailable' }))
        } catch {
          response.statusCode = 502
          response.setHeader('Content-Type', 'application/json')
          response.end(JSON.stringify({ error: 'Audius full stream unavailable' }))
        }
      })
    },
  }
}

function createArchiveStreamPlugin() {
  return {
    name: 'blackboard-archive-stream',
    configureServer(server) {
      server.middlewares.use('/api/archive-stream', async (request, response) => {
        try {
          const match = (request.url || '').match(/^\/([^/?]+)/)
          const identifier = match?.[1]
          if (!identifier) {
            response.statusCode = 400
            response.end('Missing archive identifier')
            return
          }
          const metadataResponse = await fetch(`https://archive.org/metadata/${encodeURIComponent(identifier)}`)
          if (!metadataResponse.ok) {
            response.statusCode = 502
            response.end('Archive unavailable')
            return
          }
          const metadata = await metadataResponse.json()
          const file = metadata.files?.find((item) => /\.(mp3|ogg|m4a)$/i.test(item.name || '') && !/_spectrogram/i.test(item.name || ''))
          if (!file) {
            response.statusCode = 404
            response.end('No playable audio')
            return
          }
          const controller = new AbortController()
          const timeoutId = setTimeout(() => controller.abort(), 15000)
          const upstream = await fetch(`https://archive.org/download/${encodeURIComponent(identifier)}/${encodeURIComponent(file.name)}`, { signal: controller.signal })
          clearTimeout(timeoutId)
          if (!upstream.ok || !upstream.body) {
            response.statusCode = 502
            response.end('Archive stream unavailable')
            return
          }
          response.statusCode = 200
          response.setHeader('Content-Type', upstream.headers.get('content-type') || 'audio/mpeg')
          response.setHeader('Accept-Ranges', 'bytes')
          response.setHeader('Cache-Control', 'public, max-age=86400')
          Readable.fromWeb(upstream.body).pipe(response)
        } catch {
          response.statusCode = 502
          response.end('Archive stream unavailable')
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [react({ jsxRuntime: 'automatic' }), tailwindcss(), createAudiusStreamPlugin(), createArchiveStreamPlugin()],
  optimizeDeps: {
    esbuildOptions: {
      jsx: 'automatic',
      jsxImportSource: '@reactjs/user',
    },
  },
  server: {
    proxy: {
      '/api/archive': {
        target: 'https://archive.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/archive/, ''),
      },
      '/api/audius': {
        target: 'https://api.audius.co',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/audius/, ''),
      },
    },
  },
})
