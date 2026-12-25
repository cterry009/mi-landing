# Próximo hito

**Hito:** Cerrar el modo demo y dejar la landing en estado producción: validación compartida, mensajes de contacto persistidos y docs al día
**Avance estimado del proyecto:** 40 %

> Revisado 2026-12-25: el modo demo ya existe con `VITE_DEMO=true` (no `VITE_API_MODE`), la sección de proyectos ya existe
> en `App.jsx` (constante `PROJECTS`), y "CI en verde" no es verificable en local; se reformularon esas tareas.

## Tareas
- [ ] Extraer la validación de email a `backend/src/validate.js` (CommonJS, exporta `isValidEmail`) y `frontend/src/lib/validate.js` (ESM, misma expresión regular); usarla en `POST /api/contact` (`backend/src/app.js`) y en `handleSubmit` de `frontend/src/App.jsx` (antes del fetch y en modo demo)
      Criterio: `cd backend && npm test` incluye casos válido, inválido (`a@`, `sin-arroba`) y vacío para `isValidEmail` y para `POST /api/contact` (201/400) y pasa; `cd frontend && npm run lint && npm run build` termina sin errores; `grep -n "includes('@')" frontend/src/App.jsx backend/src/app.js` no devuelve nada
- [ ] Mostrar aviso visible en modo demo: con `VITE_DEMO=true`, tras enviar el formulario se ve el texto "Modo demo: no se envió nada" y no se hace fetch
      Criterio: `cd frontend && VITE_DEMO=true npm run build` pasa y `grep -r "no se envió nada" dist/` encuentra el texto; `npm run lint` sin errores
- [ ] Persistir los mensajes de contacto en el backend en un archivo JSON (ruta configurable con `CONTACT_STORE`, por defecto `backend/data/contacts.json`, ignorado por git) y exponer `GET /api/contact` protegido por `ADMIN_TOKEN` (cabecera `Authorization: Bearer <token>`)
      Criterio: `cd backend && npm test` cubre POST→GET con token (devuelve el email guardado), 401 sin token y 401 con token incorrecto, usando un `CONTACT_STORE` temporal; pasa
- [ ] Mover los datos de la sección de proyectos de la constante `PROJECTS` de `App.jsx` a `frontend/src/data/projects.json` (≥3 entradas) e importarlos
      Criterio: `grep -c "const PROJECTS" frontend/src/App.jsx` devuelve 0; `frontend/src/data/projects.json` es JSON válido con ≥3 entradas; `cd frontend && npm run lint && npm run build` sin errores
- [ ] Actualizar documentación y versión: entrada en `CHANGELOG.md`, sección de decisiones en `docs/ARQUITECTURA.md` (modo demo y almacenamiento de mensajes) y bump de versión en `frontend/package.json`
      Criterio: la versión de `frontend/package.json` coincide con la última entrada de `CHANGELOG.md`; `grep -n "VITE_DEMO\|CONTACT_STORE" docs/ARQUITECTURA.md` encuentra ambas; `cd backend && npm test` y `cd frontend && npm run lint && npm run build` pasan
