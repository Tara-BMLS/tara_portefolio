import { isAuthenticated } from '../_lib/auth.js'
import { isValidResource, setResource } from '../_lib/store.js'

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ error: 'Méthode non autorisée' })
  }

  if (!isAuthenticated(req)) {
    return res.status(401).json({ error: 'Non authentifié' })
  }

  const { resource, data } = req.body || {}

  if (!isValidResource(resource) || data === undefined) {
    return res.status(400).json({ error: 'Requête invalide' })
  }

  try {
    const saved = await setResource(resource, data)
    return res.status(200).json({ success: true, data: saved })
  } catch (err) {
    console.error('POST /api/admin/save failed', err)
    return res.status(500).json({ error: 'Échec de la sauvegarde' })
  }
}
