import assert from 'node:assert/strict'
import test from 'node:test'
import { processChat } from './chat-handler.js'

test('répond aux FAQ sans appeler le fournisseur IA', async () => {
  const result = await processChat(
    { messages: [{ role: 'user', content: 'Quels sont tes projets ?' }] },
    () => {
      throw new Error('Une FAQ ne doit pas appeler le fournisseur IA.')
    },
  )

  assert.equal(result.status, 200)
  assert.equal(result.body.source, 'faq')
  assert.match(result.body.reply, /Charmigo.*Canaan Shop/)
})

test('explique BGED et ses services sans appeler le fournisseur IA', async () => {
  const result = await processChat(
    { messages: [{ role: 'user', content: 'Que signifie BGED ?' }] },
    () => {
      throw new Error('Une question sur BGED ne doit pas appeler le fournisseur IA.')
    },
  )

  assert.equal(result.status, 200)
  assert.equal(result.body.source, 'faq')
  assert.match(result.body.reply, /BGED signifie Blitto Gauze Enock David/)
  assert.match(result.body.reply, /sites web et d’applications/)
  assert.match(result.body.reply, /design graphique et motion design/)
})

test('refuse une question libre sans configuration IA, sans requête externe', async () => {
  const previousAccountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const previousApiToken = process.env.CLOUDFLARE_API_TOKEN
  delete process.env.CLOUDFLARE_ACCOUNT_ID
  delete process.env.CLOUDFLARE_API_TOKEN

  try {
    const result = await processChat(
      { messages: [{ role: 'user', content: 'Comment le site a-t-il été conçu ?' }] },
      () => {
        throw new Error('Aucun appel externe ne doit être fait sans configuration.')
      },
    )

    assert.equal(result.status, 503)
    assert.match(result.body.error, /gratuites ne sont pas encore configurées/)
  } finally {
    if (previousAccountId === undefined) delete process.env.CLOUDFLARE_ACCOUNT_ID
    else process.env.CLOUDFLARE_ACCOUNT_ID = previousAccountId

    if (previousApiToken === undefined) delete process.env.CLOUDFLARE_API_TOKEN
    else process.env.CLOUDFLARE_API_TOKEN = previousApiToken
  }
})

test('appelle uniquement le modèle gratuit fixé et limite la génération', async () => {
  const previousAccountId = process.env.CLOUDFLARE_ACCOUNT_ID
  const previousApiToken = process.env.CLOUDFLARE_API_TOKEN
  process.env.CLOUDFLARE_ACCOUNT_ID = 'test-account'
  process.env.CLOUDFLARE_API_TOKEN = 'test-secret'

  try {
    let requestUrl
    let requestOptions

    const result = await processChat(
      { messages: [{ role: 'user', content: 'Comment le site a-t-il été conçu ?' }] },
      async (url, options) => {
        requestUrl = url
        requestOptions = options
        return new Response(JSON.stringify({
          success: true,
          result: { response: 'Avec React et Vite.' },
        }), { status: 200 })
      },
    )

    assert.match(requestUrl, /@cf\/meta\/llama-3\.3-70b-instruct-fp8-fast$/)
    assert.equal(requestOptions.headers.Authorization, 'Bearer test-secret')
    assert.equal(JSON.parse(requestOptions.body).max_tokens, 260)
    assert.deepEqual(result, {
      status: 200,
      body: { reply: 'Avec React et Vite.', source: 'ai' },
    })
  } finally {
    if (previousAccountId === undefined) delete process.env.CLOUDFLARE_ACCOUNT_ID
    else process.env.CLOUDFLARE_ACCOUNT_ID = previousAccountId

    if (previousApiToken === undefined) delete process.env.CLOUDFLARE_API_TOKEN
    else process.env.CLOUDFLARE_API_TOKEN = previousApiToken
  }
})
