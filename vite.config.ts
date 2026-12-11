import { defineConfig, loadEnv, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'

/**
 * Lokal ishlab chiqishda /api/* so'rovlarini Vercel funksiyalariga yo'naltiradi,
 * shunda `npm run dev` bilan kontakt formasi ham ishlaydi.
 * Muhit o'zgaruvchilari .env.local faylidan olinadi (git'ga tushmaydi).
 */
const vercelApiDev = (): Plugin => ({
  name: 'vercel-api-dev',
  apply: 'serve',
  configureServer(server) {
    Object.assign(process.env, loadEnv(server.config.mode, process.cwd(), ''))

    server.middlewares.use('/api/', async (req, res, next) => {
      const name = req.url?.split('?')[0].replace(/^\//, '')
      if (!name || !/^[a-z0-9-]+$/.test(name)) return next()

      try {
        const mod = await server.ssrLoadModule(`/api/${name}.ts`)
        const handler = mod[req.method ?? 'GET']
        if (typeof handler !== 'function') {
          res.statusCode = 405
          return res.end()
        }

        const chunks: Buffer[] = []
        for await (const chunk of req) chunks.push(chunk as Buffer)
        const headers = new Headers()
        for (const [key, value] of Object.entries(req.headers)) {
          if (typeof value === 'string') headers.set(key, value)
        }
        headers.set('x-real-ip', req.socket.remoteAddress ?? '127.0.0.1')

        const request = new Request(`http://${req.headers.host}${req.url}`, {
          method: req.method,
          headers,
          body: chunks.length ? Buffer.concat(chunks) : undefined,
        })
        const response: Response = await handler(request)
        res.statusCode = response.status
        response.headers.forEach((value, key) => res.setHeader(key, value))
        res.end(Buffer.from(await response.arrayBuffer()))
      } catch (error) {
        server.ssrFixStacktrace(error as Error)
        next(error)
      }
    })
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), vercelApiDev()],
})
