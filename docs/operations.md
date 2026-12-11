# Operación de Landing

## Preparar el entorno

1. Para una base nueva, prepara el [esquema de base](../schema.sql) y aplica la
   [migración de la cola de correo](../database/migrations/20260930-mail-outbox.sql).
   El esquema actual ya incluye la deduplicación.
   En una base existente, confirma el respaldo y el historial de migraciones.
   Aplica las migraciones pendientes en orden de fecha: primero la de la cola
   de correo y luego la
   [migración de deduplicación de feedback y visitas referidas](../database/migrations/20261210-submission-deduplication.sql).
   Antes de desplegar los cambios en las API de feedback y referidos, verifica
   la columna `feedback.submission_id`, el índice único
   `feedback_submission_idx` y la clave `(waitlist_id, request_id)` de
   `referral_visit_requests`. Comprueba también la tabla `mail_outbox` y la
   función de anonimización antes de habilitar los formularios en el entorno.
2. Configura Neon, Resend, Redis, Turnstile y el destino del feedback en el
   entorno aislado. Usa secretos independientes para sesión y cola. Si allí
   se comprueban los avisos internos de la lista de espera o el alta de
   contactos con consentimiento, configura `BETA_TO_EMAIL` o
   `RESEND_SEGMENT_BETA` según el recorrido. Define las variables
   `NEXT_PUBLIC_*` de ese entorno antes de compilar.
   [Variables requeridas](../scripts/production-preflight.mjs) ·
   [Configuración del alta](../src/app/api/beta-signups/route.ts).
3. Si el entorno usa un dominio propio, autoriza sus orígenes HTTPS exactos
   en `SUBMISSION_ALLOWED_ORIGINS` y sus nombres de host en
   `TURNSTILE_ALLOWED_HOSTNAMES`. Configura esos nombres también en Turnstile.
   [Control de origen](../src/app/api/feedback/route.ts) ·
   [Verificación de Turnstile](../src/lib/verify-bot.ts).
4. Ejecuta `npm run production:preflight` con las variables de ese entorno
   disponibles para el proceso. Comprueba su presencia y los requisitos de
   longitud declarados. La verificación de proveedores, remitente, migraciones
   y permisos se hace en el entorno correspondiente.

## Validar formularios y consentimiento

- Verifica una alta y un envío de feedback con datos de prueba. Confirma la
  persistencia, el estado de la cola y la recepción cuando esté autorizada la
  prueba externa. La [API de altas](../src/app/api/beta-signups/route.ts) indica
  con `duplicate` si el correo ya estaba registrado. Comprueba la entrega de
  correo por separado.
- Verifica que un reintento de [feedback](../src/app/api/feedback/route.ts) con
  el mismo `submissionId` y los mismos datos conserve una fila y dos correos en
  la cola, uno para el equipo y otro para quien envió el feedback. Si se usa el
  identificador con datos distintos, la API responde con `409`.
- Verifica que la [API de visitas referidas](../src/app/api/referral/visit/route.ts)
  cuente una sola vez cada `visitId` por referido. La
  [API de estadísticas](../src/app/api/referral/stats/route.ts) consulta el
  contador. La deduplicación de cada operación requiere su identificador.
- Revisa que se pueda aceptar, rechazar y reabrir el aviso de cookies y que la
  revocación se aplique a Google Analytics y Vercel Analytics. El
  [almacén de consentimiento](../src/lib/consent-store.ts) conserva en memoria
  la elección del documento actual si el almacenamiento del navegador falla.
  Las [pruebas de accesibilidad](../e2e/tests/accessibility.spec.ts) comprueban
  el aviso de primera visita y la reapertura de preferencias.

Para revisar los reintentos y la compatibilidad con solicitudes sin
identificador, ejecuta la [prueba local de deduplicación](../__tests__/submission-idempotency.test.ts)
desde la raíz del repositorio.

```sh
npm run test:ci -- --runInBand --runTestsByPath __tests__/submission-idempotency.test.ts
```

## Recuperar estadísticas de referidos

La lista de espera enlaza a `/referral-recovery/{en,es,de,fr}`. La página usa el
correo de inscripción y un código de un solo uso con 15 minutos de vigencia. El
código viaja en el cuerpo de la solicitud y en el texto del correo. La página
carece de analítica y el enlace del correo carece de identificadores. Una vez
validado el código se emite la misma cookie firmada que ya autoriza la consulta
de estadísticas. Una sesión activa de otro propietario se conserva.

Antes de desplegar esta ruta, aplica la
[migración de recuperación](../database/migrations/20261210-referral-recovery.sql)
después de la cola de correo y la deduplicación, en el entorno autorizado. La
ruta reutiliza Neon, Resend, Upstash, Turnstile y la firma de sesión. El
procesamiento de la cola conserva la política operativa vigente. La aplicación
genera el código al entregar el correo y la cola conserva el identificador de
la solicitud y el idioma. Cambiar o anonimizar el correo invalida la solicitud
pendiente.

## Operar la cola de correo

Los despliegues Git de Vercel están deshabilitados en
[`vercel.json`](../vercel.json). El [workflow de correo](../.github/workflows/mail-outbox.yml)
conserva únicamente el disparador manual. Cualquier ejecución alojada requiere
permiso expreso para ese repositorio, trabajo, revisión y alcance. Consulta la
[política del propietario](../AGENTS.md) antes de usarlo. La instrucción de
programar reintentos que aparece en el preflight y el runbook histórico quedó
sustituida por esa política.

La [ruta interna de correo](../src/app/api/internal/mail-outbox/route.ts) permite
consultar el estado con `GET` y solicitar reintentos con `POST`. La consulta
devuelve el número de pendientes, la antigüedad del más antiguo y el máximo de
intentos. El [script operativo](../scripts/retry-mail-outbox.mjs) se dirige a
producción y puede enviar correos pendientes. Se reserva para intervenciones
autorizadas. Revisa por separado el estado de la cola y el del proveedor antes
de reintentar un envío que ya podría haberse entregado.

Si una publicación falla, conserva la cola y las solicitudes registradas.
Evalúa la reversión de la versión desplegada con el responsable del entorno.
La [guía de octubre de 2026](../tareas/tareas-06.md) conserva el procedimiento
y la evidencia de aquella revisión.
