import { getFaqAnswer } from './faq.js'

const MODEL = '@cf/meta/llama-3.3-70b-instruct-fp8-fast'
const MAX_MESSAGES = 8
const MAX_MESSAGE_LENGTH = 600

const SYSTEM_PROMPT = `Tu es l’assistant du portfolio de Blitto Enock, étudiant en licence de génie logiciel et développeur web.
Réponds toujours en français, de façon simple, utile et concise.
Adresse-toi toujours aux visiteurs en les vouvoyant.
Réponds uniquement à partir de ces informations :
- Il développe des applications web avec HTML, CSS, JavaScript, React, Python et PHP.
- Il utilise aussi Supabase, XAMPP, Docker, Git et GitHub.
- BGED signifie Blitto Gauze Enock David. C’est aussi le nom de son activité de services numériques : création de sites web et d’applications, design graphique et motion design.
- Ses projets présentés sont Charmigo (page de liens d’un artiste), Canaan Shop (boutique mode avec commandes WhatsApp), BGED Immobilier (recherche de logements) et CMCI Convois (réservation et suivi de convois).
- Il crée aussi des visuels graphiques avec PixelLab.
- Son contact WhatsApp est +225 07 01 41 21 73 et son GitHub est https://github.com/enockblitto.
- Aucun tarif n’est publié et aucune prise de rendez-vous en ligne n’est configurée.
N’invente pas d’expérience, de prix, de coordonnées, de fonctionnalités ou de disponibilité. Si tu ne connais pas une réponse, dis-le clairement et propose de contacter Blitto par WhatsApp ou GitHub.
Ne prétends jamais effectuer une réservation, envoyer un message ou réaliser une action externe.`

function errorResponse(status, error) {
  return { status, body: { error } }
}

export async function processChat(body, fetcher = fetch) {
  const { messages } = body ?? {}

  if (!Array.isArray(messages) || messages.length === 0 || messages.length > MAX_MESSAGES) {
    return errorResponse(400, 'Envoie entre 1 et 8 messages.')
  }

  const conversation = []

  for (const message of messages) {
    if (
      !message ||
      !['user', 'assistant'].includes(message.role) ||
      typeof message.content !== 'string' ||
      message.content.trim().length === 0 ||
      message.content.length > MAX_MESSAGE_LENGTH
    ) {
      return errorResponse(400, 'Un message est vide ou dépasse 600 caractères.')
    }

    conversation.push({ role: message.role, content: message.content.trim() })
  }

  const lastMessage = conversation.at(-1)
  if (lastMessage.role !== 'user') {
    return errorResponse(400, 'Le dernier message doit être une question.')
  }

  const faqAnswer = getFaqAnswer(lastMessage.content)
  if (faqAnswer) {
    return { status: 200, body: { reply: faqAnswer, source: 'faq' } }
  }

  const accountId = process.env.CLOUDFLARE_ACCOUNT_ID?.trim()
  const apiToken = process.env.CLOUDFLARE_API_TOKEN?.trim()

  if (!accountId || !apiToken) {
    return errorResponse(
      503,
      'Les réponses FAQ fonctionnent. Les réponses IA gratuites ne sont pas encore configurées.',
    )
  }

  const endpoint = `https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(accountId)}/ai/run/${MODEL}`

  try {
    const response = await fetcher(endpoint, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiToken}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...conversation],
        max_tokens: 260,
      }),
    })

    const result = await response.json()
    const text = result?.result?.response

    if (!response.ok || result?.success !== true || typeof text !== 'string' || !text.trim()) {
      console.error('Cloudflare Workers AI request failed:', response.status)
      return errorResponse(
        503,
        'Le quota gratuit est peut-être atteint ou le service IA est indisponible. Réessaie plus tard.',
      )
    }

    return { status: 200, body: { reply: text.trim(), source: 'ai' } }
  } catch (error) {
    console.error('Cloudflare Workers AI request failed:', error)
    return errorResponse(503, 'Le service IA gratuit est temporairement indisponible.')
  }
}
