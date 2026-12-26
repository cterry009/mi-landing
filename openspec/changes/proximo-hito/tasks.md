# Próximo hito

**Hito:** Cerrar el modo demo y dejar la landing en estado producción: validación compartida, mensajes de contacto persistidos y docs al día
**Avance estimado del proyecto:** 40 %

> Revisado 2026-12-25: el modo demo ya existe con `VITE_DEMO=true` (no `VITE_API_MODE`), la sección de proyectos ya existe
> en `App.jsx` (constante `PROJECTS`), y "CI en verde" no es verificable en local; se reformularon esas tareas.

## Tareas
- [x] Extraer la validación de email a `backend/src/validate.js` (CommonJS, exporta `isValidEmail`) y `frontend/src/lib/validate.js` (ESM, misma expresión regular); usarla en `POST /api/contact` (`backend/src/app.js`) y en `handleSubmit` de `frontend/src/App.jsx` (antes del fetch y en modo demo)
      Criterio: `cd backend && npm test` incluye casos válido, inválido (`a@`, `sin-arroba`) y vacío para `isValidEmail` y para `POST /api/contact` (201/400) y pasa; `cd frontend && npm run lint && npm run build` termina sin errores; `grep -n "includes('@')" frontend/src/App.jsx backend/src/app.js` no devuelve nada
- [ ] Mostrar aviso visible en modo demo: en `frontend/src/App.jsx`, cuando `DEMO` es true y el estado pasa a `sent`, renderizar el texto "Modo demo: no se envió nada" (la rama `if (DEMO)` de `handleSubmit` ya retorna antes del `fetch`; no cambiar eso)
      Criterio (PowerShell): `cd frontend; $env:VITE_DEMO='true'; npm run build; Remove-Item Env:VITE_DEMO` pasa y `Select-String -Path dist/assets/*.js -Pattern "no se envi"` encuentra el texto; `npm run lint` sin errores; en `App.jsx` el `return` de la rama `if (DEMO)` sigue antes del `fetch(`
- [ ] Persistir los mensajes de contacto en el backend en un archivo JSON (ruta configurable con `CONTACT_STORE`, por defecto `backend/data/contacts.json`; añadir `backend/data/` a `.gitignore`; documentar `CONTACT_STORE` y `ADMIN_TOKEN` en `backend/.env.example`) y exponer `GET /api/contact` protegido por `ADMIN_TOKEN` (cabecera `Authorization: Bearer <token>`; si `ADMIN_TOKEN` no está definido, responde 401 siempre). Sin dependencias nuevas (solo `fs`/`path`).
      Criterio: `cd backend; npm test` pasa e incluye en `test/app.test.js`: POST 201 → GET con token correcto devuelve 200 y un array que contiene el email; GET sin token → 401; GET con token incorrecto → 401; cada prueba usa un `CONTACT_STORE` en un directorio temporal (`os.tmpdir()`), sin escribir en `backend/data/`; `git check-ignore backend/data/contacts.json` lo lista
- [ ] Mover los datos de la sección de proyectos de la constante `PROJECTS` de `App.jsx` a `frontend/src/data/projects.json` (≥3 entradas) e importarlos
      Criterio: `grep -c "const PROJECTS" frontend/src/App.jsx` devuelve 0; `frontend/src/data/projects.json` es JSON válido con ≥3 entradas; `cd frontend && npm run lint && npm run build` sin errores
- [ ] Actualizar documentación y versión: entrada en `CHANGELOG.md`, sección de decisiones en `docs/ARQUITECTURA.md` (modo demo y almacenamiento de mensajes) y bump de versión en `frontend/package.json`
      Criterio: la versión de `frontend/package.json` coincide con la última entrada de `CHANGELOG.md`; `grep -n "VITE_DEMO\|CONTACT_STORE" docs/ARQUITECTURA.md` encuentra ambas; `cd backend && npm test` y `cd frontend && npm run lint && npm run build` pasan
