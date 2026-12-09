import { handleRegisterRequest } from '../../shared/registerCore.js'

export default async function handler(req) {
  return handleRegisterRequest(req, process.env)
}
