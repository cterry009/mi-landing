# mi-landing — Planteamiento del proyecto

**Repositorio:** `personal/mi-landing` (`cterry009`) · **Versión:** 1.0 · **Fecha:** 2026-12-09

## 1. Motivación y problema
Centralizar el portafolio de ingeniería de software y ciencia de datos de la cuenta `cterry009` en una aplicación web ligera con backend de contacto desacoplado, pruebas automáticas en CI y publicación estática continua en GitHub Pages, sirviendo además como contenedor de las fichas técnicas HTML de Fase 5 (`frontend/public/fichas/`).

## 2. Objetivos específicos
- **OE1:** Construir un frontend responsive en **Vite + React + Tailwind CSS** y exponer sus fichas técnicas auto-contenidas desde `frontend/public/fichas/`.
- **OE2:** Proveer API ligera en **Express** (`/api/health` y `POST /api/contact` con validación de email) y modo demo en GitHub Pages.
- **OE3:** Mantener verificación continua mediante GitHub Actions (`npm test` en backend usando `node --test`, `npm run lint` y `npm run build` en frontend).

## 3. Reproducción
```bash
cd backend && npm test
cd frontend && npm run lint && npm run build
```
