import { getAllData } from './_lib/store.js'

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET')
    return res.status(405).json({ error: 'Méthode non autorisée' })
  }

  try {
    const data = await getAllData()
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).json(data)
  } catch (err) {
    console.error('GET /api/data failed', err)
    return res.status(500).json({ error: 'Impossible de charger les données' })
  }
}
