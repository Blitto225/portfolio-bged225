import assert from 'node:assert/strict'
import test from 'node:test'
import { getFaqAnswer } from './faq.js'

test('répond aux questions fréquentes en français sans API IA', () => {
  assert.match(getFaqAnswer('Quels sont vos projets ?'), /Charmigo.*Canaan Shop/)
  assert.match(getFaqAnswer('Comment vous contacter ?'), /WhatsApp.*GitHub/)
  assert.match(getFaqAnswer('Quels sont vos tarifs ?'), /Aucun tarif n’est publié/)
  assert.match(getFaqAnswer('Quels sont vos projets ?'), /Vous pouvez/)
})

test('explique la marque BGED et ses services numériques', () => {
  const meaning = getFaqAnswer('Que signifie BGED ?')
  const services = getFaqAnswer('Quels services propose BGED ?')
  const immobilier = getFaqAnswer('Qu’est-ce que BGED Immobilier ?')

  assert.match(meaning, /BGED signifie Blitto Gauze Enock David/)
  assert.match(services, /sites web et d’applications/)
  assert.match(services, /design graphique et motion design/)
  assert.match(immobilier, /recherche de logements/)
})

test('renvoie null pour les questions qui ne sont pas une FAQ connue', () => {
  assert.equal(getFaqAnswer('Peux-tu expliquer comment tu as conçu le site ?'), null)
})
