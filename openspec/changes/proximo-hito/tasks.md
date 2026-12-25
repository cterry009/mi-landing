# Próximo hito

**Hito:** Cerrar el modo demo y dejar la landing en estado producción: validación compartida, mensajes de contacto persistidos y docs al día
**Avance estimado del proyecto:** 40 %

## Tareas
- [ ] Extraer la validación de email a un módulo compartido (`frontend/src/lib/validate.js` y `backend/src/validate.js` o paquete común) y usarlo en el formulario y en `POST /api/contact`
      Criterio: `cd backend && npm test` incluye casos válido/inválido/vacío y pasa; `cd frontend && npm run lint && npm run build` termina sin errores
- [ ] Implementar modo demo real en el frontend: `VITE_API_MODE=demo` evita la llamada a `/api` y muestra un aviso visible de "demo, no se envió nada"
      Criterio: `VITE_API_MODE=demo npm run build` genera un bundle donde `grep -r "/api/contact" dist/` no aparece en el flujo del formulario; con la variable ausente sí se hace fetch
- [ ] Persistir los mensajes de contacto en el backend con almacenamiento simple (archivo JSON o SQLite) y exponer `GET /api/contact` protegido por `ADMIN_TOKEN`
      Criterio: `npm test` en backend cubre POST→GET y 401 sin token; `curl -H "Authorization: Bearer ..." localhost:3001/api/contact` devuelve el mensaje guardado
- [ ] Añadir sección de proyectos/portafolio alimentada por `frontend/src/data/projects.json` (≥3 entradas) con su componente y estilos Tailwind
      Criterio: `npm run build` pasa y la página renderiza ≥3 tarjetas de proyecto; `npm run lint` sin errores ni advertencias
- [ ] Actualizar documentación y versión: entrada en `CHANGELOG.md`, sección de decisiones en `docs/ARQUITECTURA.md` y bump de versión en `package.json` del frontend
      Criterio: `git diff` muestra CHANGELOG con la nueva versión y ARQUITECTURA describiendo el modo demo y el almacenamiento de mensajes; CI (ci.yml y pages.yml) en verde
