import path from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

/**
 * Serves /.netlify/functions/register locally during `npm run dev`
 * so `.env` (GOOGLE_APPS_SCRIPT_URL) works without needing `netlify dev`.
 */
function localNetlifyRegisterPlugin(env) {
  return {
    name: 'local-netlify-register-middleware',
    configureServer(server) {
      server.middlewares.use('/.netlify/functions/register', async (req, res) => {
        if (env.GOOGLE_APPS_SCRIPT_URL) {
          process.env.GOOGLE_APPS_SCRIPT_URL = env.GOOGLE_APPS_SCRIPT_URL
        }
        if (env.APPS_SCRIPT_SECRET) {
          process.env.APPS_SCRIPT_SECRET = env.APPS_SCRIPT_SECRET
        }

        const chunks = []
        for await (const chunk of req) {
          chunks.push(chunk)
        }
        const rawBody = Buffer.concat(chunks)

        try {
          const fnUrl = pathToFileURL(
            path.resolve(process.cwd(), 'netlify/functions/register.mjs')
          ).href
          const { default: handler } = await import(/* @vite-ignore */ `${fnUrl}?t=${Date.now()}`)
          const webReq = new Request('http://localhost/.netlify/functions/register', {
            method: req.method || 'GET',
            headers: req.headers,
            body:
              req.method === 'GET' || req.method === 'HEAD'
                ? undefined
                : rawBody,
          })

          const webRes = await handler(webReq)
          res.statusCode = webRes.status
          webRes.headers.forEach((value, key) => {
            res.setHeader(key, value)
          })
          const text = await webRes.text()
          res.end(text)
        } catch (err) {
          res.statusCode = 500
          res.setHeader('Content-Type', 'application/json')
          res.end(
            JSON.stringify({
              success: false,
              error: err?.message || 'Local function execution error.',
            })
          )
        }
      })
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localNetlifyRegisterPlugin(env)],
  }
})
