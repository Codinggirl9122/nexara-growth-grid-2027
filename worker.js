import { handleRegisterRequest } from './functions/_shared/registerCore.js'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/api/register') {
      return handleRegisterRequest(request, env)
    }
    if (env.ASSETS) {
      return env.ASSETS.fetch(request)
    }
    return new Response('Not found', { status: 404 })
  },
}
