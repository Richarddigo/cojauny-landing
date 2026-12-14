# Recuperación y deduplicación en PostgreSQL local

El 14 de diciembre de 2026 se comprobó la revisión `9e4c0d174d06509b61228eb7e756ed65850a710a`, que integra la PR #28 (`68ced206`) con `main` (`9e400683`). Se usaron datos inventados en PostgreSQL 17.12 para Windows, con escucha en `127.0.0.1`, autenticación SCRAM y `fsync` activado. El archivo de EDB se verificó contra el SHA-256 del distribuidor. [Distribución de PostgreSQL para Windows](https://www.postgresql.org/download/windows/)

## Migraciones y persistencia

Se prepararon dos bases independientes. La primera partía del esquema histórico `94273f3:schema.sql`. La segunda partía del esquema de la revisión candidata. En ambas se creó un alta y un mensaje de feedback antes de aplicar, por este orden, las migraciones de [cola](../database/migrations/20260930-mail-outbox.sql), [deduplicación](../database/migrations/20261210-submission-deduplication.sql) y [recuperación](../database/migrations/20261210-referral-recovery.sql).

Se creó una solicitud de recuperación, una visita y un mensaje en la cola y se volvieron a aplicar las tres migraciones. Ambas bases conservaron las cinco filas comprobadas, incluido el feedback anterior sin identificador. Los catálogos coincidieron en columnas, restricciones, índices, funciones y triggers, normalizando los saltos de línea de las definiciones. La caducidad predeterminada de la solicitud fue de 900 segundos. Tras detener y arrancar PostgreSQL, se volvieron a verificar las cinco filas de cada base.

## Pruebas de los handlers

Los mismos nueve casos de las suites se ejecutaron primero con PGlite y después con PostgreSQL 17.12. Para la segunda ejecución se sustituyó el adaptador de base de las pruebas por un pool local de `pg@8.23.1`; se conservó el SQL de los handlers. Cada suite utilizó tres sesiones independientes y llegó a tres consultas simultáneas. Las solicitudes HTTP de salida estaban bloqueadas en la ejecución nativa.

| Suite | Comportamiento cubierto | PGlite | PostgreSQL |
|---|---|---:|---:|
| [Recuperación](../__tests__/referral-recovery.test.ts) | Una solicitud pendiente por propietario, cookie y estadísticas, caducidad, consumo único concurrente, revocación al anonimizar | 4/4 | 4/4 |
| [Deduplicación](../__tests__/submission-idempotency.test.ts) | Un feedback y dos avisos tras reintentos, contenido ya registrado, compatibilidad con clientes anteriores, rollback de cola y visitas concurrentes | 5/5 | 5/5 |

El envío de Resend lo interceptó el doble de prueba de la suite. La aplicación todavía requiere comprobar la migración en el entorno de destino y la recepción del código en un buzón de prueba autorizado. Los datos del clúster de verificación se eliminaron después de detenerlo.
