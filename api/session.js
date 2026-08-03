import { parseCookies, verifySessionToken, COOKIE_NAME } from './_lib/auth.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Méthode non autorisée' })
  }

  const cookies = parseCookies(req)
  const authenticated = verifySessionToken(cookies[COOKIE_NAME])

  return res.status(200).json({ authenticated })
}
