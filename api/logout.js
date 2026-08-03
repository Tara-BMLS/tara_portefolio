import { buildClearCookie } from './_lib/auth.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Méthode non autorisée' })
  }

  res.setHeader('Set-Cookie', buildClearCookie())
  return res.status(200).json({ success: true })
}
