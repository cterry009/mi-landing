const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
const { isValidEmail } = require('./validate')

// La app se arma aquí y se arranca en index.js, para poder probarla sin abrir un puerto fijo.
const app = express()

app.use(cors())
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok' })
})

// La ruta se lee en cada llamada para poder cambiarla por entorno (y en pruebas).
const storePath = () =>
  process.env.CONTACT_STORE || path.join(__dirname, '..', 'data', 'contacts.json')

const readContacts = () => {
  try {
    const data = JSON.parse(fs.readFileSync(storePath(), 'utf8'))
    return Array.isArray(data) ? data : []
  } catch {
    return []
  }
}

const saveContact = (email) => {
  const file = storePath()
  const contacts = readContacts()
  contacts.push({ email, createdAt: new Date().toISOString() })
  fs.mkdirSync(path.dirname(file), { recursive: true })
  fs.writeFileSync(file, JSON.stringify(contacts, null, 2))
}

app.post('/api/contact', (req, res) => {
  const { email } = req.body || {}
  if (!isValidEmail(email)) {
    return res.status(400).json({ error: 'Email inválido' })
  }
  try {
    saveContact(email)
  } catch (err) {
    console.error('No se pudo guardar el contacto:', err.message)
    return res.status(500).json({ error: 'No se pudo guardar' })
  }
  res.status(201).json({ received: true })
})

app.get('/api/contact', (req, res) => {
  const token = process.env.ADMIN_TOKEN
  const header = req.get('Authorization') || ''
  if (!token || header !== `Bearer ${token}`) {
    return res.status(401).json({ error: 'No autorizado' })
  }
  res.json(readContacts())
})

module.exports = app
