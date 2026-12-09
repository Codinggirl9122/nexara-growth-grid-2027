import { handleRegisterRequest } from '../../functions/_shared/registerCore.js'

export default async function handler(req) {
  return handleRegisterRequest(req, process.env)
}
