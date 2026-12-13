import assert from 'node:assert/strict'
import test from 'node:test'
import { getFaqAnswer } from './faq.js'

test('répond aux questions fréquentes en français sans API IA', () => {
  assert.match(getFaqAnswer('Quels sont tes projets ?'), /Charmigo.*Canaan Shop/)
  assert.match(getFaqAnswer('Comment te contacter ?'), /WhatsApp.*GitHub/)
  assert.match(getFaqAnswer('Quels sont tes tarifs ?'), /Aucun tarif n’est publié/)
})

test('renvoie null pour les questions qui ne sont pas une FAQ connue', () => {
  assert.equal(getFaqAnswer('Peux-tu expliquer comment tu as conçu le site ?'), null)
})
