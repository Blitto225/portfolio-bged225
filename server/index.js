import express from 'express'
import { rateLimit } from 'express-rate-limit'
import { processChat } from './chat-handler.js'

const app = express()
const port = Number(process.env.PORT) || 3001
const allowedOrigin = process.env.CORS_ORIGIN?.trim()

app.use((req, res, next) => {
  const origin = req.get('Origin')

  if (allowedOrigin && origin) {
    if (origin !== allowedOrigin) {
      return res.status(403).json({ error: 'Cette origine n’est pas autorisée.' })
    }

    res.setHeader('Access-Control-Allow-Origin', allowedOrigin)
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type')
    res.setHeader('Vary', 'Origin')
  }

  if (req.method === 'OPTIONS') return res.sendStatus(204)
  next()
})

app.use(express.json({ limit: '6kb' }))

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'portfolio-api' })
})

const chatLimiter = rateLimit({
  windowMs: 60 * 1000,
  limit: 10,
  standardHeaders: 'draft-8',
  legacyHeaders: false,
  message: { error: 'Trop de messages en peu de temps. Réessaie dans une minute.' },
})

app.post('/api/chat', chatLimiter, async (req, res) => {
  const result = await processChat(req.body)
  return res.status(result.status).json(result.body)
})

app.use((error, _req, res, _next) => {
  if (error?.type === 'entity.too.large') {
    return res.status(413).json({ error: 'La requête est trop volumineuse.' })
  }

  if (error instanceof SyntaxError && 'body' in error) {
    return res.status(400).json({ error: 'Le corps de la requête doit être un JSON valide.' })
  }

  console.error('Portfolio API request failed:', error)
  return res.status(500).json({ error: 'Une erreur serveur est survenue.' })
})

app.listen(port, () => {
  console.log(`API prête sur http://localhost:${port}`)
})
