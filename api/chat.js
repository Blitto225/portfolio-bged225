import { processChat } from '../server/chat-handler.js'

export const config = {
  api: {
    bodyParser: {
      sizeLimit: '6kb',
    },
  },
}

export default async function handler(req, res) {
  const allowedOrigin = process.env.CORS_ORIGIN?.trim()
  const origin = req.headers.origin

  if (allowedOrigin && origin) {
    if (origin !== allowedOrigin) {
      return res.status(403).json({ error: 'Cette origine n’est pas autorisée.' })
    }

    res.setHeader('Access-Control-Allow-Origin', allowedOrigin)
    res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.setHeader('Vary', 'Origin')
  }

  if (req.method === 'OPTIONS') return res.status(204).end()
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST, OPTIONS')
    return res.status(405).json({ error: 'Méthode non autorisée.' })
  }

  const contentLength = Number(req.headers['content-length'])
  if (Number.isFinite(contentLength) && contentLength > 6 * 1024) {
    return res.status(413).json({ error: 'La requête est trop volumineuse.' })
  }

  const result = await processChat(req.body)
  return res.status(result.status).json(result.body)
}
