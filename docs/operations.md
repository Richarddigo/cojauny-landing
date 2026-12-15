# Operación de Landing

## Preparar el entorno

1. Para una base nueva, prepara el [esquema de base](../schema.sql) y aplica la
   [migración de la cola de correo](../database/migrations/20260930-mail-outbox.sql).
   El esquema actual ya incluye la deduplicación y la recuperación de referidos.
   En una base existente, confirma el respaldo y el historial de migraciones.
   Aplica las migraciones pendientes en orden de fecha: primero la de la cola
   de correo y luego la
   [migración de deduplicación de feedback y visitas referidas](../database/migrations/20261210-submission-deduplication.sql).
   Si se va a habilitar la recuperación, aplica a continuación la
   [migración de recuperación](../database/migrations/20261210-referral-recovery.sql).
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
  correo por separado. El aviso `[beta-signups] segment membership unconfirmed`
  indica que el alta quedó guardada y la incorporación al segmento de novedades
  carece de confirmación. Sólo se intenta al registrar un alta nueva con
  consentimiento y segmento configurado.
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

Mientras se solicita o canjea un código, el formulario conserva juntos el
correo y el código enviados. Al cambiar de dirección, se borran el código y los
avisos de la anterior. La tecla Intro en el campo del código solo intenta
canjearlo si contiene texto.

Si no llega respuesta en 20 segundos, la página interrumpe la espera y permite
reintentar manualmente. El servidor puede haber procesado la petición. Si el
canje se interrumpió, vuelve a abrir la página en el mismo navegador para
comprobar si ya se guardó la sesión. La primera solicitud abre un plazo de
15 minutos. Hasta que termine, pedir otro código conserva el anterior, incluso
si ya se utilizó. Un código consumido no puede volver a canjearse. La respuesta
202 es la misma aunque la dirección no esté inscrita y tampoco confirma que
el correo haya llegado al buzón.

Antes de desplegar esta ruta, aplica la
[migración de recuperación](../database/migrations/20261210-referral-recovery.sql)
después de la cola de correo y la deduplicación, en el entorno autorizado. La
ruta reutiliza Neon, Resend, Upstash, Turnstile y la firma de sesión. El
procesamiento de la cola conserva la política operativa vigente. La aplicación
genera el código al entregar el correo y la cola conserva el identificador de
la solicitud y el idioma. Cambiar o anonimizar el correo invalida la solicitud
pendiente.

## Operar la cola de correo

GitHub Actions permanece deshabilitado. El workflow de correo conserva
únicamente el disparador manual y Vercel tiene deshabilitados los despliegues
desde Git. [Política del propietario](../AGENTS.md) ·
[Workflow de correo](../.github/workflows/mail-outbox.yml) ·
[Configuración de Vercel](../vercel.json).

La ruta interna de correo permite consultar el número de pendientes, la
antigüedad del más antiguo y el máximo de intentos mediante un `GET`
autenticado. Revisa ese estado y el del proveedor antes de reintentar un
correo que ya podría haberse entregado.
[Ruta interna de correo](../src/app/api/internal/mail-outbox/route.ts).

Para un reintento manual, obtén autorización expresa para esa intervención en
producción. Desde la raíz del repositorio, ejecuta el script local con
`MAIL_OUTBOX_SECRET` disponible en el entorno del proceso. El script envía
un `POST` autenticado al endpoint de producción, que puede enviar correos
pendientes, y consulta el estado posterior con `GET`.
[Script operativo](../scripts/retry-mail-outbox.mjs).

Cada llamada de reintento procesa un lote de hasta 20 correos pendientes
cuyo siguiente intento ya está habilitado. El comando termina con error si,
después de la consulta, quedan pendientes de más de 15 minutos. Puede haber
enviado parte del lote antes de devolver el error. Revisa el resumen, la cola
y el estado del proveedor antes de solicitar otra intervención autorizada.
[Límite del lote](../src/lib/mail-outbox.ts) ·
[Umbral de antigüedad](../scripts/retry-mail-outbox.mjs).

```sh
node scripts/retry-mail-outbox.mjs
```

Si una publicación falla, conserva la cola y las solicitudes registradas.
Evalúa la reversión de la versión desplegada con el responsable del entorno.
La [guía de octubre de 2026](../tareas/tareas-06.md) conserva el procedimiento
y la evidencia de aquella revisión.

## Evidencia pendiente del entorno

- **Migraciones.** En el entorno de destino, confirma las migraciones de las
  funciones que vayas a habilitar y comprueba la cola, los índices y la función de anonimización
  antes de habilitar los formularios. Conserva el resultado asociado al
  entorno y a la revisión. [Comprobación local de migraciones y concurrencia en PostgreSQL 17](../tareas/referral-migrations-postgres-20261214.md).
- **Correo.** Usa una solicitud de prueba autorizada y constata la persistencia,
  el estado de la cola, la respuesta del proveedor y la recepción en el
  buzón de prueba. Las respuestas interceptadas del navegador solo acreditan
  el comportamiento del formulario.
- **Borrado de cuenta.** Con una cuenta de prueba y autorización para ese
  entorno, sigue la confirmación tipada y distingue la aceptación del borrado
  completado. Confirma los datos eliminados, anonimizados o retenidos contra
  la política y el resultado del backend. Los plazos operativos y la
  aceptación de las tiendas requieren su propia evidencia.

## Revisión de privacidad y proveedores

El aviso de App aporta la identidad del operador y el contacto de privacidad
confirmados por el responsable. Su borrador deja pendiente la revisión de
retención, encargados y regiones. El responsable debe conciliar también el
alcance de la política web y móvil, la autoridad competente, la jurisdicción,
los plazos publicados, las transferencias, las garantías de seguridad y el
alcance de la supresión. La corrección del contacto y de las instrucciones
de borrado no acredita ni aprueba ese conjunto de condiciones.
[Aviso de App en revisión](https://github.com/Richarddigo/cojauny-app/blob/main/docs/PRIVACY_POLICY.md) ·
[Conciliación Landing y App](https://github.com/Richarddigo/cojauny-app/blob/main/docs/ops/LANDING_ALIGNMENT_TRACKER.md).

La página de subprocesadores conserva como histórico el listado de mayo de
2026 con Supabase, Zoho y Dynadot. La implementación versionada integra Neon
para la base de datos, Resend para correo, Upstash Redis para límites de
solicitudes y Cloudflare Turnstile para verificar formularios. Estas referencias
acreditan las integraciones en el código. Antes de publicar el inventario
vigente, el responsable debe confirmar qué servicios están habilitados, qué
datos trata cada uno y cuáles son sus regiones, contratos y mecanismos de
transferencia. Incluye los servicios de la app y de la web que corresponda
divulgar y conserva la lista anterior como evidencia fechada.
[Listado histórico](../src/locales/legal.ts) · [Neon](../src/lib/db.ts) ·
[Resend](../src/lib/mail-outbox.ts) · [Upstash](../src/lib/ratelimit.ts) ·
[Turnstile](../src/lib/verify-bot.ts).
