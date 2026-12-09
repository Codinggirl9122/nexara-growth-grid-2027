import { handleRegisterRequest } from '../../shared/registerCore.js'

export async function onRequest(context) {
  return handleRegisterRequest(context.request, context.env)
}
