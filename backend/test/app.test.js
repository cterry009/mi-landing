// Pruebas de la API con el runner nativo de Node (node --test), sin dependencias extra.
const { test, before, after } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const os = require('node:os')
const path = require('node:path')
const app = require('../src/app')

let server
let base
let tmpDir

before(async () => {
  tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'contacts-'))
  process.env.CONTACT_STORE = path.join(tmpDir, 'contacts.json')
  process.env.ADMIN_TOKEN = 'token-de-prueba'
  server = app.listen(0)
  await new Promise((resolve) => server.once('listening', resolve))
  base = `http://127.0.0.1:${server.address().port}`
})

after(() => {
  server.close()
  fs.rmSync(tmpDir, { recursive: true, force: true })
  delete process.env.CONTACT_STORE
  delete process.env.ADMIN_TOKEN
})

const post = (body) =>
  fetch(`${base}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  })

test('GET /api/health responde ok', async () => {
  const res = await fetch(`${base}/api/health`)
  assert.equal(res.status, 200)
  assert.deepEqual(await res.json(), { status: 'ok' })
})

test('POST /api/contact acepta un email válido', async () => {
  const res = await post({ email: 'persona@ejemplo.com' })
  assert.equal(res.status, 201)
  assert.deepEqual(await res.json(), { received: true })
})

test('POST 201 y luego GET con token correcto devuelve el email', async () => {
  assert.equal((await post({ email: 'guardado@ejemplo.com' })).status, 201)
  const res = await fetch(`${base}/api/contact`, {
    headers: { Authorization: 'Bearer token-de-prueba' },
  })
  assert.equal(res.status, 200)
  const list = await res.json()
  assert.ok(Array.isArray(list))
  assert.ok(list.some((c) => c.email === 'guardado@ejemplo.com'))
})

test('GET /api/contact sin token responde 401', async () => {
  assert.equal((await fetch(`${base}/api/contact`)).status, 401)
})

test('GET /api/contact con token incorrecto responde 401', async () => {
  const res = await fetch(`${base}/api/contact`, {
    headers: { Authorization: 'Bearer otro' },
  })
  assert.equal(res.status, 401)
})

test('POST /api/contact rechaza un email sin @', async () => {
  const res = await post({ email: 'no-es-un-email' })
  assert.equal(res.status, 400)
})

test('POST /api/contact rechaza emails incompletos', async () => {
  assert.equal((await post({ email: 'a@' })).status, 400)
  assert.equal((await post({ email: 'sin-arroba' })).status, 400)
})

test('POST /api/contact rechaza el cuerpo vacío', async () => {
  const res = await post({})
  assert.equal(res.status, 400)
})

test('POST /api/contact rechaza un email que no es texto', async () => {
  const res = await post({ email: 12345 })
  assert.equal(res.status, 400)
})

test('POST /api/contact rechaza un email vacío', async () => {
  const res = await post({ email: '' })
  assert.equal(res.status, 400)
})
