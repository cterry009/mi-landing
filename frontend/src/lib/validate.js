// Misma expresión regular que backend/src/validate.js: mantenerlas iguales.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export function isValidEmail(value) {
  return typeof value === 'string' && EMAIL_RE.test(value.trim())
}
