import { isAuthenticated } from '../_lib/auth.js'
import { resetAllData } from '../_lib/store.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Méthode non autorisée' })
  }

  if (!isAuthenticated(req)) {
    return res.status(401).json({ error: 'Non authentifié' })
  }

  try {
    const data = await resetAllData()
    return res.status(200).json({ success: true, data })
  } catch (err) {
    console.error('POST /api/admin/reset failed', err)
    return res.status(500).json({ error: 'Échec de la réinitialisation' })
  }
}
