import { verifyPassword, createSessionToken, buildSessionCookie } from './_lib/auth.js'

// Anti brute-force best-effort (mémoire de l'instance, remise à zéro au redéploiement/cold start).
// Pour une protection distribuée robuste il faudrait un store partagé (Redis/KV).
const attempts = new Map()
const WINDOW_MS = 10 * 60 * 1000
const MAX_ATTEMPTS = 8

function isRateLimited(ip) {
  const now = Date.now()
  const entry = attempts.get(ip)
  if (!entry || now - entry.start > WINDOW_MS) {
    attempts.set(ip, { start: now, count: 1 })
    return false
  }
  entry.count += 1
  return entry.count > MAX_ATTEMPTS
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Méthode non autorisée' })
  }

  const ip = req.headers['x-forwarded-for']?.split(',')[0]?.trim() || req.socket?.remoteAddress || 'unknown'

  if (isRateLimited(ip)) {
    return res.status(429).json({ error: 'Trop de tentatives. Réessayez dans quelques minutes.' })
  }

  const { password } = req.body || {}

  if (!verifyPassword(password)) {
    return res.status(401).json({ error: 'Mot de passe incorrect' })
  }

  const token = createSessionToken()
  res.setHeader('Set-Cookie', buildSessionCookie(token))
  return res.status(200).json({ success: true })
}
