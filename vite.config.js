import path from 'node:path'
import { pathToFileURL } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, loadEnv } from 'vite'

/**
 * Serves /api/register (and /.netlify/functions/register) locally during `npm run dev`
 * so `.env` (GOOGLE_APPS_SCRIPT_URL) works without extra CLI wrappers.
 */
function localRegisterFunctionPlugin(env) {
  const handleLocal = async (req, res) => {
    const runtimeEnv = {
      GOOGLE_APPS_SCRIPT_URL: env.GOOGLE_APPS_SCRIPT_URL || process.env.GOOGLE_APPS_SCRIPT_URL,
      APPS_SCRIPT_SECRET: env.APPS_SCRIPT_SECRET || process.env.APPS_SCRIPT_SECRET,
    }

    const chunks = []
    for await (const chunk of req) {
      chunks.push(chunk)
    }
    const rawBody = Buffer.concat(chunks)

    try {
      const coreUrl = pathToFileURL(
        path.resolve(process.cwd(), 'functions/_shared/registerCore.js')
      ).href
      const { handleRegisterRequest } = await import(/* @vite-ignore */ `${coreUrl}?t=${Date.now()}`)
      const webReq = new Request('http://localhost/api/register', {
        method: req.method || 'GET',
        headers: req.headers,
        body: req.method === 'GET' || req.method === 'HEAD' ? undefined : rawBody,
      })

      const webRes = await handleRegisterRequest(webReq, runtimeEnv)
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
  }

  return {
    name: 'local-register-function-middleware',
    configureServer(server) {
      server.middlewares.use('/api/register', handleLocal)
      server.middlewares.use('/.netlify/functions/register', handleLocal)
    },
  }
}

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  return {
    plugins: [react(), localRegisterFunctionPlugin(env)],
  }
})
