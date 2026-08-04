import { createHmac, timingSafeEqual } from 'crypto'

export const COOKIE_NAME = 'tara_admin_session'
export const SESSION_MAX_AGE = 4 * 60 * 60 // 4 heures, en secondes

function getSecret() {
  const secret = process.env.ADMIN_SESSION_SECRET
  if (!secret) {
    throw new Error('ADMIN_SESSION_SECRET is not configured')
  }
  return secret
}

function hmac(value) {
  return createHmac('sha256', getSecret()).update(value).digest('hex')
}

// Compare deux valeurs de longueur variable en temps constant
function safeEqual(a, b) {
  const bufA = Buffer.from(hmac(a), 'hex')
  const bufB = Buffer.from(hmac(b), 'hex')
  return timingSafeEqual(bufA, bufB)
}

export function verifyPassword(candidate) {
  const expected = process.env.ADMIN_PASSWORD
  if (!expected || typeof candidate !== 'string' || !candidate) {
    return false
  }
  return safeEqual(candidate, expected)
}

export function createSessionToken() {
  const expiresAt = Date.now() + SESSION_MAX_AGE * 1000
  const signature = hmac(String(expiresAt))
  return `${expiresAt}.${signature}`
}

export function verifySessionToken(token) {
  if (!token || typeof token !== 'string' || !token.includes('.')) {
    return false
  }
  const [expiresAtRaw, signature] = token.split('.')
  const expiresAt = Number(expiresAtRaw)
  if (!Number.isFinite(expiresAt) || expiresAt < Date.now()) {
    return false
  }
  const expectedSignature = hmac(expiresAtRaw)
  const sigBuf = Buffer.from(signature, 'hex')
  const expectedBuf = Buffer.from(expectedSignature, 'hex')
  if (sigBuf.length !== expectedBuf.length) return false
  return timingSafeEqual(sigBuf, expectedBuf)
}

export function isAuthenticated(req) {
  const cookies = parseCookies(req)
  return verifySessionToken(cookies[COOKIE_NAME])
}

export function parseCookies(req) {
  const header = req.headers.cookie
  if (!header) return {}
  return header.split(';').reduce((acc, part) => {
    const [key, ...rest] = part.trim().split('=')
    if (key) acc[key] = decodeURIComponent(rest.join('='))
    return acc
  }, {})
}

export function buildSessionCookie(token) {
  const attrs = [
    `${COOKIE_NAME}=${encodeURIComponent(token)}`,
    'Path=/',
    'HttpOnly',
    'Secure',
    'SameSite=Strict',
    `Max-Age=${SESSION_MAX_AGE}`
  ]
  return attrs.join('; ')
}

export function buildClearCookie() {
  return `${COOKIE_NAME}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`
}
