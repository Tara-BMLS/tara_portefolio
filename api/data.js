import { getAllData, getSeedData } from './_lib/store.js'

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
    // Redis indisponible (base archivée, variables manquantes…) : on sert les
    // données par défaut plutôt que de laisser le portfolio public vide.
    console.error('GET /api/data failed, serving seed data', err)
    res.setHeader('Cache-Control', 'no-store')
    return res.status(200).json(getSeedData())
  }
}
