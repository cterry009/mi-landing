const { test } = require('node:test')
const assert = require('node:assert/strict')
const { isValidEmail } = require('../src/validate')

test('isValidEmail acepta un email válido', () => {
  assert.equal(isValidEmail('persona@ejemplo.com'), true)
})

test('isValidEmail rechaza inválidos', () => {
  assert.equal(isValidEmail('a@'), false)
  assert.equal(isValidEmail('sin-arroba'), false)
})

test('isValidEmail rechaza vacío y no texto', () => {
  assert.equal(isValidEmail(''), false)
  assert.equal(isValidEmail(undefined), false)
  assert.equal(isValidEmail(12345), false)
})
